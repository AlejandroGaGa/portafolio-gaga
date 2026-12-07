import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from '@/i18n/routing';
import { isBlockedAgent } from '@/shared/security/bots';

const intl = createMiddleware(routing);

/**
 * Rechaza scrapers y rastreadores de IA; al resto le detecta el idioma (cookie o
 * `Accept-Language`) y reescribe la ruta al segmento `[locale]`.
 */
export default function proxy(request: NextRequest): NextResponse {
  if (isBlockedAgent(request.headers.get('user-agent'))) {
    return new NextResponse('Forbidden', { status: 403 });
  }
  return intl(request);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
