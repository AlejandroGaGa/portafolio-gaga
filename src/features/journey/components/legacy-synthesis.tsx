import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Reveal } from '@/shared/components/reveal';
import type { Chapter } from '@/core/interfaces/chapter.interface';

/**
 * Props de {@link LegacySynthesis}.
 */
interface LegacySynthesisProps {
  readonly chapters: readonly Chapter[];
}

/**
 * Síntesis "Lo que dejé": el legado de cada empresa en una sola vista.
 */
export function LegacySynthesis({ chapters }: LegacySynthesisProps): ReactNode {
  const t = useTranslations();
  return (
    <section id="legacy" aria-labelledby="legacy-title" className="section-shell">
      <Reveal>
        <p className="eyebrow">{t('legacy.eyebrow')}</p>
        <h2 id="legacy-title" className="section-title">
          {t('legacy.title')}
        </h2>
        <p className="section-lead">{t('legacy.subtitle')}</p>
      </Reveal>
      <ol
        data-scroll-x=""
        className="-mx-6 mt-12 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto px-6 pb-3 sm:-mx-8 sm:px-8 md:mx-0 md:mt-14 md:grid md:grid-cols-2 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {chapters
          .filter((chapter) => chapter.personal === undefined)
          .map((chapter) => (
            <li
              key={chapter.slug}
              className="glass-strong flex w-[78vw] max-w-sm shrink-0 snap-center gap-4 rounded-3xl border border-white/70 p-6 shadow-sm md:w-auto md:max-w-none"
            >
              <span>
                <span className="text-ink-soft block text-xs">{chapter.company}</span>
                <span className="font-display block text-xl">{chapter.legacy.title}</span>
                <span className="text-ink-soft mt-1 line-clamp-4 block text-sm leading-relaxed md:line-clamp-none md:text-justify md:hyphens-auto">
                  {chapter.legacy.description}
                </span>
              </span>
            </li>
          ))}
      </ol>
    </section>
  );
}
