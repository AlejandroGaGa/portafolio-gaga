'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ChapterSectionProps } from '@/core/interfaces/chapter-section-props.interface';
import { SectionLabel } from '@/features/journey/components/sections/section-label';
import { motion } from 'motion/react';
import { staggerItem } from '@/shared/motion/stagger';

/**
 * Tecnologías y herramientas principales del capítulo.
 */
export function StackSection({ chapter }: ChapterSectionProps): ReactNode {
  const t = useTranslations('sections');

  return (
    <div>
      <SectionLabel>{t('stack')}</SectionLabel>
      <ul className="flex flex-wrap gap-2">
        {chapter.stack.map((item, index) => (
          <motion.li
            key={item}
            {...staggerItem(index, 0.03)}
            className="text-ink border-ink/15 rounded-full border px-3.5 py-1.5 text-sm"
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
