import '@fontsource/poppins/300.css';
import '@fontsource/poppins/300-italic.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@/app/globals.css';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { Locale } from '@/core/enums/locale.enum';
import { SITE_NAME, SITE_URL, localizedPath } from '@/config/site';
import { routing } from '@/i18n/routing';

/**
 * Props del layout por idioma.
 */
interface LocaleLayoutProps {
  readonly children: ReactNode;
}

export const viewport: Viewport = {
  themeColor: '#fbf9f6',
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
  const t = await getTranslations({ locale, namespace: 'metadata' });
  const url = localizedPath(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: t('title'),
    description: t('description'),
    keywords: t.raw('keywords') as string[],
    applicationName: SITE_NAME,
    authors: [{ name: 'Alejandro Garcia Gallardo', url: SITE_URL }],
    creator: 'Alejandro Garcia Gallardo',
    category: 'technology',
    alternates: {
      canonical: url,
      languages: { es: '/', en: '/en', 'x-default': '/' },
    },
    openGraph: {
      type: 'profile',
      url,
      siteName: SITE_NAME,
      title: t('ogTitle'),
      description: t('description'),
      locale: locale === Locale.EN ? 'en_US' : 'es_MX',
      alternateLocale: locale === Locale.EN ? ['es_MX'] : ['en_US'],
      images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: t('ogTitle') }],
      firstName: 'Alejandro',
      lastName: 'Garcia Gallardo',
    },
    twitter: {
      card: 'summary_large_image',
      images: ['/opengraph-image.jpg'],
      title: t('ogTitle'),
      description: t('description'),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    formatDetection: { telephone: false },
  };
}

/** Marca `<html>` si la bienvenida ya se mostró en esta sesión. */
const SPLASH_SCRIPT =
  "try{if(sessionStorage.getItem('milo-splash-seen')==='1')document.documentElement.dataset.splash='seen';var th=localStorage.getItem('theme');if(th==='dark'){document.documentElement.dataset.theme='dark';var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content','#12100e')}var h=localStorage.getItem('hand');if(h)document.documentElement.dataset.hand=h}catch(e){}";

/**
 * Layout raíz por idioma: fuentes, estilos globales y mensajes de traducción.
 */
export default async function LocaleLayout({ children }: LocaleLayoutProps): Promise<ReactNode> {
  const locale = await getLocale();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="min-h-dvh">
        <Script id="milo-splash-seen" strategy="beforeInteractive">
          {SPLASH_SCRIPT}
        </Script>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
