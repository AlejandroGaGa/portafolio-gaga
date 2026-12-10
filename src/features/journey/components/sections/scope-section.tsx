'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ChapterSectionProps } from '@/core/interfaces/chapter-section-props.interface';
import { SectionLabel } from '@/features/journey/components/sections/section-label';
import { motion } from 'motion/react';
import { staggerItem } from '@/shared/motion/stagger';

/**
 * Alcance en formato compacto: personas a cargo, sistemas y presupuesto, si aplica.
 */
export function ScopeSection({ chapter }: ChapterSectionProps): ReactNode {
  const t = useTranslations('sections');
  const { people, systems, budget } = chapter.scope;
  const tiles = [
    {
      label: t('people'),
      value: people > 0 ? String(people) : '1',
      caption: people > 0 ? t('teamLead', { count: people }) : t('individualContributor'),
    },
    ...(budget !== undefined ? [{ label: t('budget'), value: budget, caption: '' }] : []),
  ];

  return (
    <div>
      <SectionLabel>{t('scope')}</SectionLabel>
      <div className="grid gap-3 sm:grid-cols-[auto_minmax(0,1fr)]">
        {tiles.map((tile, index) => (
          <motion.div
            key={tile.label}
            {...staggerItem(index)}
            className="bg-ink text-cream flex min-w-36 flex-col justify-between gap-3 rounded-3xl p-5"
          >
            <span className="text-cream/60 text-xs tracking-[0.18em] uppercase">{tile.label}</span>
            <span className="font-display text-4xl leading-none">{tile.value}</span>
            {tile.caption && <span className="text-cream/75 text-sm">{tile.caption}</span>}
          </motion.div>
        ))}
        <motion.div
          {...staggerItem(tiles.length)}
          className="border-surface/80 bg-surface/80 rounded-3xl border p-5 shadow-sm"
        >
          <span className="text-ink-soft text-xs tracking-[0.18em] uppercase">{t('systems')}</span>
          <ul className="mt-3 flex flex-col gap-2">
            {systems.map((system) => (
              <li key={system} className="text-ink flex gap-2.5 text-[0.95rem] leading-snug">
                <span
                  aria-hidden="true"
                  className="bg-beige-deep mt-2 size-1.5 shrink-0 rounded-full"
                />
                {system}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
