import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ChapterSectionProps } from '@/core/interfaces/chapter-section-props.interface';
import { SectionLabel } from '@/features/journey/components/sections/section-label';

/**
 * "Qué hice": responsabilidades y trabajo realizado, una idea por línea.
 */
export function HighlightsSection({ chapter }: ChapterSectionProps): ReactNode {
  const t = useTranslations('sections');

  return (
    <div>
      <SectionLabel>{t('highlights')}</SectionLabel>
      <ul className="grid gap-y-3">
        {chapter.highlights.map((item) => (
          <li key={item} className="text-ink flex gap-3 text-justify leading-relaxed hyphens-auto">
            <span
              aria-hidden="true"
              className="mt-2.5 size-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: 'var(--color-beige-deep)' }}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
