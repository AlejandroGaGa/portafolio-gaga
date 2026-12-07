import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';
import { BLOCKED_AI_CRAWLERS } from '@/shared/security/bots';

/** Buscadores sí; rastreadores de IA no. La API nunca se indexa. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: [...BLOCKED_AI_CRAWLERS], disallow: '/' },
      { userAgent: '*', allow: '/', disallow: '/api/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
