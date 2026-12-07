import { notFound } from 'next/navigation';
import * as rootParams from 'next/root-params';
import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { routing } from '@/i18n/routing';

/**
 * Resuelve el idioma de cada petición (parámetro raíz `[locale]`) y carga sus mensajes.
 */
export default getRequestConfig(async () => {
  const locale = await rootParams.locale();
  if (!hasLocale(routing.locales, locale)) notFound();
  const messages = (await import(`@/i18n/messages/${locale}.json`)) as { default: Messages };
  return { locale, messages: messages.default };
});
