import { useTranslations } from 'next-intl';
import { ShowMore } from '@/shared/components/show-more';
import type { ReactNode } from 'react';
import type { ChapterSectionProps } from '@/core/interfaces/chapter-section-props.interface';
import { SectionLabel } from '@/features/journey/components/sections/section-label';

/**
 * La historia del capítulo: una frase de contexto y, debajo, cómo llegué, qué aprendí y
 * por qué pasé al siguiente capítulo.
 */
export function ContextSection({ chapter }: ChapterSectionProps): ReactNode {
  const t = useTranslations('sections');

  return (
    <div>
      <SectionLabel>{t('context')}</SectionLabel>
      <p className="font-display text-ink text-2xl leading-snug text-balance md:text-3xl">
        {chapter.context}
      </p>
      <ShowMore collapsedClass="max-h-28">
        <p className="text-ink-soft mt-5 text-lg leading-relaxed hyphens-auto md:text-justify">
          {chapter.story}
        </p>
      </ShowMore>
    </div>
  );
}
