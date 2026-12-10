'use client';

import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Locale } from '@/core/enums/locale.enum';
import { Link, usePathname } from '@/i18n/navigation';

/**
 * Enlace al mismo contenido en el otro idioma (ES ↔ EN).
 *
 * @remarks
 * Conserva la ruta actual: desde `/journey/x` lleva a `/en/journey/x` y viceversa.
 */
export function LanguageSwitcher(): ReactNode {
  const t = useTranslations('header');
  const locale = useLocale();
  const pathname = usePathname();
  const target = locale === Locale.ES ? Locale.EN : Locale.ES;

  return (
    <Link
      href={pathname}
      locale={target}
      hrefLang={target}
      aria-label={t('switchLanguage')}
      className="text-ink-soft hover:text-ink hover:bg-surface/60 grid h-11 min-w-11 place-items-center rounded-xl px-2 text-sm font-semibold tracking-wide transition"
    >
      {t('languageShort')}
    </Link>
  );
}
