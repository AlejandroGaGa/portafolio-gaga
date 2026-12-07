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
      className="relative overflow-hidden rounded-3xl p-6 text-white shadow-xl md:p-8"
      style={{
        backgroundColor: `color-mix(in oklab, ${chapter.brand.color} 70%, #1d1a16)`,
      }}
    >
      <p className="text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
        {t('sections.legacy')}
      </p>
      <h4 className="font-display mt-3 text-3xl leading-tight md:text-4xl">
        {chapter.legacy.title}
      </h4>
      <p className="mt-3 max-w-prose text-justify leading-relaxed hyphens-auto text-white/90">
        {chapter.legacy.description}
      </p>
    </aside>
  );
}
