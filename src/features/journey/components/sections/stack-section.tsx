import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ChapterSectionProps } from '@/core/interfaces/chapter-section-props.interface';
import { SectionLabel } from '@/features/journey/components/sections/section-label';

/**
 * Tecnologías y herramientas principales del capítulo.
 */
export function StackSection({ chapter }: ChapterSectionProps): ReactNode {
  const t = useTranslations('sections');

  return (
    <div>
      <SectionLabel>{t('stack')}</SectionLabel>
      <ul className="flex flex-wrap gap-2">
        {chapter.stack.map((item) => (
          <li
            key={item}
            className="text-ink rounded-full border border-white/80 bg-white/75 px-3 py-1.5 text-sm shadow-sm"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
