import '@fontsource/poppins/300.css';
import '@fontsource/poppins/300-italic.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@/app/globals.css';
import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { profileReader } from '@/config/container';
import { routing } from '@/i18n/routing';

/**
 * Props del layout por idioma.
 */
interface LocaleLayoutProps {
  readonly children: ReactNode;
}

export const viewport: Viewport = {
  themeColor: '#faf6ef',
  viewportFit: 'cover',
};

/**
 * Genera una versión estática del sitio por idioma.
 */
export function generateStaticParams(): { locale: string }[] {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * Metadatos base traducidos, con enlaces alternos entre idiomas.
 */
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const [t, profile] = await Promise.all([getTranslations('metadata'), profileReader.get(locale)]);
  return {
    title: t('title', { initials: profile.initials }),
    description: t('description'),
    alternates: { languages: { es: '/', en: '/en' } },
  };
}

/**
 * Layout raíz por idioma: fuentes, estilos globales y mensajes de traducción.
 */
export default async function LocaleLayout({ children }: LocaleLayoutProps): Promise<ReactNode> {
  const locale = await getLocale();

  return (
    <html lang={locale}>
      <body className="min-h-dvh">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
