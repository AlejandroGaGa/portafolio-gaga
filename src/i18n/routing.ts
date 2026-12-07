import { defineRouting } from 'next-intl/routing';
import { Locale } from '@/core/enums/locale.enum';

/**
 * Configuración de rutas por idioma.
 *
 * @remarks
 * `as-needed`: el español vive sin prefijo (`/journey/x`) y el inglés con prefijo
 * (`/en/journey/x`), así los enlaces existentes no cambian.
 */
export const routing = defineRouting({
  locales: Object.values(Locale),
  defaultLocale: Locale.ES,
  localePrefix: 'as-needed',
});
