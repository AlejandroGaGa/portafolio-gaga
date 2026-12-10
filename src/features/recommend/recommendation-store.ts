import type { Recommendation } from '@/content/recommendations';

/**
 * Guarda las recomendaciones en Upstash Redis (API REST, sin SDK).
 * Acepta las variables de Upstash o las que crea la integración de Vercel.
 */
const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
const KEY = 'recommendations';

export interface StoredRecommendation extends Recommendation {
  readonly id: string;
  readonly at: number;
}

export const isStoreReady = (): boolean => Boolean(url && token);

async function redis(command: readonly string[]): Promise<unknown> {
  if (!url || !token) return null;
  const response = await fetch(url, {
    method: 'POST',
    // eslint-disable-next-line @typescript-eslint/naming-convention -- cabecera HTTP estándar
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(command),
    cache: 'no-store',
    signal: AbortSignal.timeout(8_000),
  }).catch(() => null);
  if (!response?.ok) return null;
  const json = (await response.json()) as { result?: unknown };
  return json.result ?? null;
}

export async function saveRecommendation(rec: StoredRecommendation): Promise<boolean> {
  return (await redis(['HSET', KEY, rec.id, JSON.stringify(rec)])) !== null;
}

export async function hideRecommendation(id: string): Promise<void> {
  await redis(['HDEL', KEY, id]);
}

export async function listRecommendations(): Promise<StoredRecommendation[]> {
  const result = await redis(['HVALS', KEY]);
  if (!Array.isArray(result)) return [];
  return result
    .flatMap((raw) => {
      try {
        return [JSON.parse(String(raw)) as StoredRecommendation];
      } catch {
        return [];
      }
    })
    .sort((a, b) => b.at - a.at);
}
