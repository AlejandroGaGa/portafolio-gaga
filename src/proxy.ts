import createMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing';

/**
 * Detecta el idioma (cookie o `Accept-Language`) y reescribe la ruta al segmento `[locale]`.
 */
export default createMiddleware(routing);

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
