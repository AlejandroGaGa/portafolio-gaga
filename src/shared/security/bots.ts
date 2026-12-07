/**
 * Rastreadores de IA y herramientas de scraping que no aportan visitas.
 *
 * @remarks
 * Los buscadores (Googlebot, Bingbot) y las vistas previas de redes (LinkedIn, WhatsApp,
 * X, Facebook, Slack) quedan permitidos para no afectar el SEO ni al compartir el enlace.
 */
export const BLOCKED_AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'CCBot',
  'anthropic-ai',
  'ClaudeBot',
  'Claude-Web',
  'Google-Extended',
  'PerplexityBot',
  'Bytespider',
  'Amazonbot',
  'Applebot-Extended',
  'FacebookBot',
  'Diffbot',
  'Omgilibot',
  'ImagesiftBot',
  'cohere-ai',
] as const;

/** Clientes de scraping genéricos que se rechazan en el servidor. */
const SCRAPER_PATTERN =
  /(scrapy|python-requests|python-urllib|aiohttp|httpx|go-http-client|java\/|libwww|wget|curl\/|okhttp|node-fetch|axios\/|headlesschrome|phantomjs|selenium|puppeteer|playwright|ahrefsbot|semrushbot|mj12bot|dotbot|petalbot|dataforseobot)/i;

const AI_PATTERN = new RegExp(BLOCKED_AI_CRAWLERS.join('|'), 'i');

/** Verdadero si el agente parece un scraper o un rastreador de IA bloqueado. */
export function isBlockedAgent(userAgent: string | null): boolean {
  if (!userAgent) return true;
  return SCRAPER_PATTERN.test(userAgent) || AI_PATTERN.test(userAgent);
}
