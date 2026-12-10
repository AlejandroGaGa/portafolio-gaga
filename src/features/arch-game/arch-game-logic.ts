/**
 * Simulación del reto "Black Friday". Hay varias arquitecturas válidas; la eficiencia se
 * mide contra la más barata posible, que se calcula probando todas las combinaciones.
 */

export type Edge = 'none' | 'cloudflare' | 'cloudfront';
export type Security = 'none' | 'awsWaf' | 'cloudflareWaf';
export type Compute = 'containers' | 'spot' | 'lambda';
export type DatabaseSize = 'small' | 'medium' | 'large';
export type Queue = 'none' | 'sqs' | 'kafka';

export interface ArchConfig {
  readonly edge: Edge;
  readonly security: Security;
  readonly compute: Compute;
  /** Instancias para contenedores o spot (Lambda escala sola). */
  readonly instances: number;
  readonly balancer: boolean;
  readonly cache: boolean;
  readonly replica: boolean;
  readonly database: DatabaseSize;
  readonly queue: Queue;
}

export const INITIAL_CONFIG: ArchConfig = {
  edge: 'none',
  security: 'none',
  compute: 'containers',
  instances: 1,
  balancer: false,
  cache: false,
  replica: false,
  database: 'small',
  queue: 'none',
};

export const BUDGET = 5000;
export const PEAK_RPS = 20_000;
export const MAX_INSTANCES = 16;

/** Precios mensuales en USD (Lambda se cobra por uso: USD por cada req/s sostenida). */
export const PRICE = {
  edge: { none: 0, cloudflare: 150, cloudfront: 250 },
  security: { none: 0, awsWaf: 300, cloudflareWaf: 200 },
  container: 400,
  spot: 220,
  lambdaPerRps: 0.15,
  balancer: 150,
  cache: 350,
  replica: 900,
  database: { small: 600, medium: 1200, large: 2400 },
  queue: { none: 0, sqs: 100, kafka: 900 },
} as const;

export const INSTANCE_RPS = 1500;
export const DB_QPS = { small: 2000, medium: 4000, large: 6000 } as const;
export const REPLICA_QPS = 3000;
const STATIC_SHARE = 0.6;
const QUERIES_PER_REQUEST = 0.5;
const CACHE_HIT = 0.7;

export function appTraffic(config: ArchConfig): number {
  return Math.round(PEAK_RPS * (config.edge === 'none' ? 1 : 1 - STATIC_SHARE));
}

export function monthlyCost(config: ArchConfig): number {
  const compute =
    config.compute === 'lambda'
      ? Math.round(appTraffic(config) * PRICE.lambdaPerRps)
      : config.instances * (config.compute === 'spot' ? PRICE.spot : PRICE.container);
  return (
    PRICE.edge[config.edge] +
    PRICE.security[config.security] +
    compute +
    (config.balancer ? PRICE.balancer : 0) +
    (config.cache ? PRICE.cache : 0) +
    (config.replica ? PRICE.replica : 0) +
    PRICE.database[config.database] +
    PRICE.queue[config.queue]
  );
}

/** Las tres metas que ve el jugador (sin decir qué pieza falló). */
export interface Goals {
  readonly siteUp: boolean;
  readonly ordersSafe: boolean;
  readonly inBudget: boolean;
}

export function evaluate(config: ArchConfig): Goals & { readonly cost: number } {
  const load = appTraffic(config);
  // El WAF de Cloudflare solo protege si el tráfico pasa por Cloudflare.
  const secure =
    config.security === 'awsWaf' ||
    (config.security === 'cloudflareWaf' && config.edge === 'cloudflare');
  let computeOk: boolean;
  if (config.compute === 'lambda') computeOk = true;
  else {
    const needed = Math.ceil(load / INSTANCE_RPS) + (config.compute === 'spot' ? 1 : 0);
    computeOk = config.instances >= needed && (config.instances === 1 || config.balancer);
  }
  const dbLoad = load * QUERIES_PER_REQUEST * (config.cache ? 1 - CACHE_HIT : 1);
  const dbOk = DB_QPS[config.database] + (config.replica ? REPLICA_QPS : 0) >= dbLoad;
  const cost = monthlyCost(config);
  return {
    siteUp: secure && computeOk && dbOk,
    ordersSafe: config.queue !== 'none',
    inBudget: cost <= BUDGET,
    cost,
  };
}

export const isWin = (goals: Goals): boolean => goals.siteUp && goals.ordersSafe && goals.inBudget;

/** Costo de la arquitectura válida más barata (fuerza bruta, se calcula una vez). */
export const MIN_COST: number = (() => {
  let best = Number.POSITIVE_INFINITY;
  const edges: Edge[] = ['none', 'cloudflare', 'cloudfront'];
  const securities: Security[] = ['awsWaf', 'cloudflareWaf'];
  const computes: Compute[] = ['containers', 'spot', 'lambda'];
  const dbs: DatabaseSize[] = ['small', 'medium', 'large'];
  const queues: Queue[] = ['sqs', 'kafka'];
  for (const edge of edges)
    for (const security of securities)
      for (const compute of computes)
        for (
          let instances = 1;
          instances <= (compute === 'lambda' ? 1 : MAX_INSTANCES);
          instances++
        )
          for (const balancer of [false, true])
            for (const cache of [false, true])
              for (const replica of [false, true])
                for (const database of dbs)
                  for (const queue of queues) {
                    const result = evaluate({
                      edge,
                      security,
                      compute,
                      instances,
                      balancer,
                      cache,
                      replica,
                      database,
                      queue,
                    });
                    if (isWin(result)) best = Math.min(best, result.cost);
                  }
  return best;
})();

/** 0 a 1: qué tan cerca quedó del costo mínimo posible. */
export function efficiency(cost: number): number {
  return Math.max(0, Math.min(1, MIN_COST / cost));
}

/** Valida una configuración que llega de afuera (API). */
export function parseConfig(value: unknown): ArchConfig | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  const oneOf = <T extends string>(x: unknown, list: readonly T[]): x is T =>
    typeof x === 'string' && (list as readonly string[]).includes(x);
  if (
    !oneOf(v.edge, ['none', 'cloudflare', 'cloudfront'] as const) ||
    !oneOf(v.security, ['none', 'awsWaf', 'cloudflareWaf'] as const) ||
    !oneOf(v.compute, ['containers', 'spot', 'lambda'] as const) ||
    !oneOf(v.database, ['small', 'medium', 'large'] as const) ||
    !oneOf(v.queue, ['none', 'sqs', 'kafka'] as const) ||
    typeof v.instances !== 'number' ||
    !Number.isInteger(v.instances) ||
    v.instances < 1 ||
    v.instances > MAX_INSTANCES
  )
    return null;
  return {
    edge: v.edge,
    security: v.security,
    compute: v.compute,
    instances: v.instances,
    balancer: v.balancer === true,
    cache: v.cache === true,
    replica: v.replica === true,
    database: v.database,
    queue: v.queue,
  };
}
