import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ChapterSectionProps } from '@/core/interfaces/chapter-section-props.interface';

/**
 * Tarjeta destacada "Lo que dejé": el diferenciador de cada capítulo.
 */
export function LegacySection({ chapter }: ChapterSectionProps): ReactNode {
  const t = useTranslations();
  return (
    <aside
      className="text-cream relative overflow-hidden rounded-3xl p-6 shadow-xl md:p-8"
      style={{
        backgroundColor: 'var(--color-ink)',
      }}
    >
      <p className="text-cream/80 text-xs font-semibold tracking-[0.2em] uppercase">
        {t('sections.legacy')}
      </p>
      <h4 className="font-display mt-3 text-3xl leading-tight md:text-4xl">
        {chapter.legacy.title}
      </h4>
      <p className="text-cream/90 mt-3 max-w-prose leading-relaxed hyphens-auto md:text-justify">
        {chapter.legacy.description}
      </p>
    </aside>
  );
}
