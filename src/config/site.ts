/**
 * Dirección pública del sitio, base de las URLs absolutas (canonical, Open Graph, sitemap).
 *
 * @remarks
 * Define `NEXT_PUBLIC_SITE_URL` (por ejemplo `https://alejandrogallardo.dev`) al publicar.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(
  /\/$/,
  '',
);

/** Nombre con el que el sitio aparece en buscadores y al compartirse. */
export const SITE_NAME = 'Alejandro Gallardo';

/** Ruta pública de una página en el idioma dado (español sin prefijo). */
export function localizedPath(locale: string, path = ''): string {
  const prefix = locale === 'es' ? '' : `/${locale}`;
  return `${prefix}${path}` || '/';
}
