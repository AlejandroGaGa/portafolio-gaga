import type { ArchGameCopy } from '@/content/arch-game';
import {
  INITIAL_CONFIG,
  PRICE,
  type ArchConfig,
  type Compute,
  type DatabaseSize,
  type Edge,
  type Queue,
  type Security,
} from '@/features/arch-game/arch-game-logic';

/** Capas del tablero, de arriba (usuarios) hacia abajo (datos). */
export const LANES = ['edge', 'security', 'compute', 'extras', 'database', 'queue'] as const;
export type LaneId = (typeof LANES)[number];

export type ServiceId =
  | 'cloudflare'
  | 'cloudfront'
  | 'awsWaf'
  | 'cloudflareWaf'
  | 'containers'
  | 'spot'
  | 'lambda'
  | 'balancer'
  | 'cache'
  | 'replica'
  | 'dbSmall'
  | 'dbMedium'
  | 'dbLarge'
  | 'sqs'
  | 'kafka';

export interface Service {
  readonly id: ServiceId;
  readonly lane: LaneId;
  readonly label: string;
  readonly detail: string;
  /** Costo mensual fijo; `null` si es por instancia o por uso. */
  readonly price: number | null;
  readonly priceNote?: 'each' | 'usage';
}

/**
 * Logos oficiales opcionales: si colocas el archivo en `public/images/services/` y agregas su
 * ruta aquí, el juego lo usa en lugar del ícono genérico. Ejemplo: `lambda: '/images/services/lambda.svg'`.
 */
export const SERVICE_LOGOS: Partial<Record<ServiceId, string>> = {};

/** Catálogo de servicios con los textos del idioma actual. */
export function buildServices(copy: ArchGameCopy): readonly Service[] {
  const l = copy.layers;
  const opt = (
    layer: readonly [string, ...(readonly [string, string])[]],
    index: number,
  ): readonly [string, string] => layer[index] as readonly [string, string];
  const make = (
    id: ServiceId,
    lane: LaneId,
    [label, detail]: readonly [string, string],
    price: number | null,
    priceNote?: 'each' | 'usage',
  ): Service => ({ id, lane, label, detail, price, ...(priceNote ? { priceNote } : {}) });
  return [
    make('cloudflare', 'edge', opt(l.edge, 2), PRICE.edge.cloudflare),
    make('cloudfront', 'edge', opt(l.edge, 3), PRICE.edge.cloudfront),
    make('awsWaf', 'security', opt(l.security, 2), PRICE.security.awsWaf),
    make('cloudflareWaf', 'security', opt(l.security, 3), PRICE.security.cloudflareWaf),
    make('containers', 'compute', opt(l.compute, 1), PRICE.container, 'each'),
    make('spot', 'compute', opt(l.compute, 2), PRICE.spot, 'each'),
    make('lambda', 'compute', opt(l.compute, 3), null, 'usage'),
    make('balancer', 'extras', l.balancer, PRICE.balancer),
    make('cache', 'extras', l.cache, PRICE.cache),
    make('replica', 'extras', l.replica, PRICE.replica),
    make('dbSmall', 'database', opt(l.database, 1), PRICE.database.small),
    make('dbMedium', 'database', opt(l.database, 2), PRICE.database.medium),
    make('dbLarge', 'database', opt(l.database, 3), PRICE.database.large),
    make('sqs', 'queue', opt(l.queue, 2), PRICE.queue.sqs),
    make('kafka', 'queue', opt(l.queue, 3), PRICE.queue.kafka),
  ];
}

/** Lo que hay en el tablero. */
export interface Board {
  readonly edge: ServiceId | null;
  readonly security: ServiceId | null;
  readonly compute: ServiceId | null;
  readonly extras: readonly ServiceId[];
  readonly database: ServiceId | null;
  readonly queue: ServiceId | null;
  readonly instances: number;
}

export const EMPTY_BOARD: Board = {
  edge: null,
  security: null,
  compute: null,
  extras: [],
  database: null,
  queue: null,
  instances: 1,
};

/** Coloca un servicio en su capa (en extras se suma; en las demás reemplaza). */
export function place(board: Board, service: Service): Board {
  if (service.lane === 'extras') {
    return board.extras.includes(service.id)
      ? board
      : { ...board, extras: [...board.extras, service.id] };
  }
  return { ...board, [service.lane]: service.id };
}

export function remove(board: Board, lane: LaneId, id?: ServiceId): Board {
  if (lane === 'extras') return { ...board, extras: board.extras.filter((item) => item !== id) };
  return { ...board, [lane]: null };
}

/** El tablero mínimo para desplegar: algo que corra la app y algo que guarde los datos. */
export const isDeployable = (board: Board): boolean =>
  board.compute !== null && board.database !== null;

export function toConfig(board: Board): ArchConfig {
  const edge: Record<string, Edge> = { cloudflare: 'cloudflare', cloudfront: 'cloudfront' };
  const security: Record<string, Security> = { awsWaf: 'awsWaf', cloudflareWaf: 'cloudflareWaf' };
  const compute: Record<string, Compute> = {
    containers: 'containers',
    spot: 'spot',
    lambda: 'lambda',
  };
  const database: Record<string, DatabaseSize> = {
    dbSmall: 'small',
    dbMedium: 'medium',
    dbLarge: 'large',
  };
  const queue: Record<string, Queue> = { sqs: 'sqs', kafka: 'kafka' };
  return {
    ...INITIAL_CONFIG,
    edge: (board.edge && edge[board.edge]) ?? 'none',
    security: (board.security && security[board.security]) ?? 'none',
    compute: (board.compute && compute[board.compute]) ?? 'containers',
    instances: board.instances,
    balancer: board.extras.includes('balancer'),
    cache: board.extras.includes('cache'),
    replica: board.extras.includes('replica'),
    database: (board.database && database[board.database]) ?? 'small',
    queue: (board.queue && queue[board.queue]) ?? 'none',
  };
}
