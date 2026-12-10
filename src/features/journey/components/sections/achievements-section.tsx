'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ChapterSectionProps } from '@/core/interfaces/chapter-section-props.interface';
import { SectionLabel } from '@/features/journey/components/sections/section-label';
import { motion } from 'motion/react';
import { staggerItem } from '@/shared/motion/stagger';

/**
 * Logros como lista de frases directas; la cifra, si la hay, abre la frase resaltada.
 */
export function AchievementsSection({ chapter }: ChapterSectionProps): ReactNode {
  const t = useTranslations('sections');

  return (
    <div>
      <SectionLabel>{t('achievements')}</SectionLabel>
      <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        {chapter.achievements.map((achievement, index) => (
          <motion.li
            key={achievement.description}
            {...staggerItem(index, 0.1)}
            className="border-ink/15 flex flex-col gap-2 border-t pt-4"
          >
            {achievement.metric !== undefined && (
              <span className="font-display text-ink text-4xl leading-none font-light tracking-tight md:text-5xl">
                {achievement.metric}
              </span>
            )}
            <p
              className={
                achievement.metric !== undefined
                  ? 'text-ink-soft text-[0.95rem] leading-snug'
                  : 'text-ink text-lg leading-snug'
              }
            >
              {achievement.description}
            </p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
