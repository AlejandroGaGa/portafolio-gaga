import type { Locale } from '@/core/enums/locale.enum';
import { routing } from '@/i18n/routing';

/**
 * Prefijo de URL del idioma: vacío para el idioma por defecto.
 *
 * @param locale - Idioma actual.
 * @returns `''` para español y `'/en'` para inglés.
 */
export function localePrefix(locale: Locale): string {
  return locale === routing.defaultLocale ? '' : `/${locale}`;
}
