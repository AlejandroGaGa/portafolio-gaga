import type { MetadataRoute } from 'next';
import { SITE_URL, localizedPath } from '@/config/site';
import { CHAPTERS } from '@/content/chapters/chapter-list';

/** Mapa del sitio con las versiones en español e inglés de cada página. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', ...CHAPTERS.map((chapter) => `/journey/${chapter.es.slug}`)];
  return pages.map((path) => ({
    url: `${SITE_URL}${localizedPath('es', path)}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.7,
    alternates: {
      languages: {
        es: `${SITE_URL}${localizedPath('es', path)}`,
        en: `${SITE_URL}${localizedPath('en', path)}`,
      },
    },
  }));
}
