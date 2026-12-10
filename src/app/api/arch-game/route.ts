import { NextResponse, type NextRequest } from 'next/server';
import { efficiency, evaluate, isWin, parseConfig } from '@/features/arch-game/arch-game-logic';
import { RateLimiter, clientIp, readJson, rejectUnsafeRequest } from '@/shared/security/api-guard';
import { redis } from '@/shared/storage/redis';

/**
 * Registro del reto de arquitectura:
 * - `last`: costo de la última persona que ganó (la siguiente intenta gastar menos).
 * - `plays`: los últimos 3 intentos con nombre, eficiencia y costo.
 * El servidor vuelve a simular cada intento: no confía en lo que diga el navegador.
 */
const LAST_KEY = 'arch-game:last';
const PLAYS_KEY = 'arch-game:plays';
const MAX_PLAYS = 3;
const MAX_BODY_BYTES = 2_000;
const limiter = new RateLimiter(30, 60 * 60 * 1000);

interface LastWin {
  readonly cost: number;
  readonly at: number;
}

export interface Play {
  readonly name: string;
  readonly won: boolean;
  readonly cost: number;
  /** 0 a 100. */
  readonly efficiency: number;
  readonly at: number;
}

/** Respaldo en memoria si Upstash no está configurado (se pierde al reiniciar). */
let memoryLast: LastWin | null = null;
let memoryPlays: Play[] = [];

/** Nombre limpio: sin saltos ni etiquetas, máximo 24 caracteres. */
function cleanName(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const name = value
    .replace(/[\u0000-\u001f<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 24);
  return name.length >= 2 ? name : null;
}

async function readLast(): Promise<LastWin | null> {
  const raw = await redis(['GET', LAST_KEY]);
  if (typeof raw !== 'string') return memoryLast;
  try {
    const parsed = JSON.parse(raw) as LastWin;
    return typeof parsed.cost === 'number' ? parsed : memoryLast;
  } catch {
    return memoryLast;
  }
}

async function readPlays(): Promise<Play[]> {
  const raw = await redis(['LRANGE', PLAYS_KEY, '0', String(MAX_PLAYS - 1)]);
  if (!Array.isArray(raw)) return memoryPlays;
  return raw.flatMap((item) => {
    try {
      return [JSON.parse(String(item)) as Play];
    } catch {
      return [];
    }
  });
}

const noStore = { headers: { 'Cache-Control': 'no-store' } };

export async function GET(): Promise<NextResponse> {
  const [last, plays] = await Promise.all([readLast(), readPlays()]);
  return NextResponse.json({ last, plays }, noStore);
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const rejected = rejectUnsafeRequest(request, MAX_BODY_BYTES);
  if (rejected) return rejected;
  if (limiter.isLimited([`ip:${clientIp(request)}`])) {
    return NextResponse.json({ error: 'limit' }, { status: 429 });
  }
  const body = await readJson(request, MAX_BODY_BYTES);
  const config = parseConfig(body.config);
  const name = cleanName(body.name);
  if (!config || !name) return NextResponse.json({ error: 'invalid' }, { status: 400 });

  const result = evaluate(config);
  const won = isWin(result);
  const previous = await readLast();
  const play: Play = {
    name,
    won,
    cost: result.cost,
    efficiency: won ? Math.round(efficiency(result.cost) * 100) : 0,
    at: Date.now(),
  };

  memoryPlays = [play, ...memoryPlays].slice(0, MAX_PLAYS);
  await redis(['LPUSH', PLAYS_KEY, JSON.stringify(play)]);
  await redis(['LTRIM', PLAYS_KEY, '0', String(MAX_PLAYS - 1)]);
  if (won) {
    const entry: LastWin = { cost: result.cost, at: play.at };
    memoryLast = entry;
    await redis(['SET', LAST_KEY, JSON.stringify(entry)]);
  }
  return NextResponse.json({ previous, plays: await readPlays() }, noStore);
}
