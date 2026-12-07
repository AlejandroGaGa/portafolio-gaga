import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ChapterSectionProps } from '@/core/interfaces/chapter-section-props.interface';
import { SectionLabel } from '@/features/journey/components/sections/section-label';

/**
 * Logros como lista de frases directas; la cifra, si la hay, abre la frase resaltada.
 */
export function AchievementsSection({ chapter }: ChapterSectionProps): ReactNode {
  const t = useTranslations('sections');
  const accent = `color-mix(in oklab, ${chapter.brand.color} 80%, #1d1a16)`;

  return (
    <div>
      <SectionLabel>{t('achievements')}</SectionLabel>
      <ul className="divide-ink/10 divide-y rounded-2xl bg-white/80 px-5 shadow-sm">
        {chapter.achievements.map((achievement) => (
          <li
            key={achievement.description}
            className="text-ink flex gap-3 py-3.5 text-justify text-[0.95rem] leading-relaxed hyphens-auto"
          >
            <span
              aria-hidden="true"
              className="mt-2.5 size-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: chapter.brand.color }}
            />
            <p>
              {achievement.metric !== undefined && (
                <strong className="font-semibold whitespace-nowrap" style={{ color: accent }}>
                  {achievement.metric}{' '}
                </strong>
              )}
              {achievement.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
