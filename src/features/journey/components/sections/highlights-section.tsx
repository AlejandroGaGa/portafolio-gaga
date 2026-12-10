'use client';

import { useTranslations } from 'next-intl';
import { ShowMore } from '@/shared/components/show-more';
import type { ReactNode } from 'react';
import type { ChapterSectionProps } from '@/core/interfaces/chapter-section-props.interface';
import { SectionLabel } from '@/features/journey/components/sections/section-label';
import { motion } from 'motion/react';
import { staggerItem } from '@/shared/motion/stagger';

/**
 * "Qué hice": responsabilidades y trabajo realizado, una idea por línea.
 */
export function HighlightsSection({ chapter }: ChapterSectionProps): ReactNode {
  const t = useTranslations('sections');

  return (
    <div>
      <SectionLabel>{t('highlights')}</SectionLabel>
      <ShowMore collapsedClass="max-h-48">
        <ul className="grid gap-y-3">
          {chapter.highlights.map((item, index) => (
            <motion.li
              key={item}
              {...staggerItem(index)}
              className="text-ink flex gap-3 leading-relaxed"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 size-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--color-beige-deep)' }}
              />
              {item}
            </motion.li>
          ))}
        </ul>
      </ShowMore>
    </div>
  );
}
