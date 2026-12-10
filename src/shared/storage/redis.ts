/**
 * Cliente mínimo de Upstash Redis (API REST, sin SDK). Acepta las variables de Upstash o
 * las que crea la integración de Vercel. Devuelve `null` si no está configurado o falla.
 */
const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;

export const isRedisReady = (): boolean => Boolean(url && token);

export async function redis(command: readonly string[]): Promise<unknown> {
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
