import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';

/** Permite indexar todo excepto la API del chat. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
