'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { CHAPTERS } from '@/content/chapters/chapter-list';
import { isWorkChapter } from '@/shared/utils/is-work-chapter';

/** Años completos desde el primer empleo; se actualiza solo con el tiempo. */
function yearsOfExperience(): number {
  const starts = CHAPTERS.map((chapter) => chapter.es)
    .filter(isWorkChapter)
    .map((chapter) => chapter.period.start);
  const first = starts.reduce((a, b) => (a.year * 12 + a.month <= b.year * 12 + b.month ? a : b));
  const now = new Date();
  const months = (now.getFullYear() - first.year) * 12 + (now.getMonth() + 1 - first.month);
  return Math.max(1, Math.floor(months / 12));
}

/**
 * Lo que un reclutador necesita en 5 segundos: experiencia, qué busco y modalidad.
 */
export function HeroFacts(): ReactNode {
  const t = useTranslations('hero');
  const facts = [t('years', { count: yearsOfExperience() }), t('lookingFor'), t('mode')];
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {facts.map((fact) => (
        <li
          key={fact}
          className="border-ink/15 bg-surface/60 text-ink rounded-full border px-3.5 py-1.5 text-xs font-medium sm:text-sm"
        >
          {fact}
        </li>
      ))}
    </ul>
  );
}
