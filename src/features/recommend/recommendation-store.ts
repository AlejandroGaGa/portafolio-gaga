import type { Recommendation } from '@/content/recommendations';
import { isRedisReady, redis } from '@/shared/storage/redis';

/**
 * Guarda las recomendaciones en Upstash Redis (API REST, sin SDK).
 * Acepta las variables de Upstash o las que crea la integración de Vercel.
 */
const KEY = 'recommendations';

export interface StoredRecommendation extends Recommendation {
  readonly id: string;
  readonly at: number;
}

export const isStoreReady = isRedisReady;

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
