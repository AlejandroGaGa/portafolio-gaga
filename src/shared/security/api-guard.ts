import { NextResponse, type NextRequest } from 'next/server';
import { isBlockedAgent } from '@/shared/security/bots';

/** Máximo de entradas en memoria por limitador, para no crecer sin control. */
const MAX_KEYS = 5000;

/**
 * Limitador de peticiones por clave (IP, correo…) en una ventana de tiempo.
 *
 * @remarks
 * Vive en la memoria del servidor: suficiente para un solo servidor. Con varias instancias
 * (serverless) conviene moverlo a Redis (por ejemplo, Upstash).
 */
export class RateLimiter {
  private readonly hits = new Map<string, number[]>();

  constructor(
    private readonly max: number,
    private readonly windowMs: number,
  ) {}

  private recent(key: string, now: number): number[] {
    return (this.hits.get(key) ?? []).filter((time) => now - time < this.windowMs);
  }

  /** Verdadero si alguna clave ya llegó al límite; si no, registra el intento. */
  isLimited(keys: readonly string[]): boolean {
    const now = Date.now();
    if (keys.some((key) => this.recent(key, now).length >= this.max)) return true;
    if (this.hits.size > MAX_KEYS) this.hits.clear();
    for (const key of keys) this.hits.set(key, [...this.recent(key, now), now]);
    return false;
  }

  /** Intentos restantes para una clave. */
  remaining(key: string): number {
    return Math.max(0, this.max - this.recent(key, Date.now()).length);
  }
}

/** IP del visitante según el proxy o la plataforma de hosting. */
export function clientIp(request: NextRequest): string {
  return (
    request.headers.get('x-real-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  );
}

/**
 * Filtros comunes para las APIs: solo JSON, solo desde este mismo sitio y cuerpo pequeño.
 *
 * @returns Una respuesta de error si la petición no pasa; `null` si puede continuar.
 */
export function rejectUnsafeRequest(request: NextRequest, maxBytes: number): NextResponse | null {
  if (isBlockedAgent(request.headers.get('user-agent'))) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host || new URL(origin).host !== host) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return NextResponse.json({ error: 'unsupported' }, { status: 415 });
  }
  const length = Number(request.headers.get('content-length') ?? '0');
  if (length > maxBytes) return NextResponse.json({ error: 'too-large' }, { status: 413 });
  return null;
}

/** Lee el cuerpo JSON sin pasar de `maxBytes` (por si falta `content-length`). */
export async function readJson(
  request: NextRequest,
  maxBytes: number,
): Promise<Record<string, unknown>> {
  const raw = await request.text().catch(() => '');
  if (raw.length > maxBytes) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

/** Tiempo máximo de espera a servicios externos, para no colgar el servidor. */
export const UPSTREAM_TIMEOUT_MS = 10_000;
