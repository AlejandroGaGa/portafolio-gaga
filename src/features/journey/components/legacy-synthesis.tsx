import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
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
    <section
      id="legacy"
      aria-labelledby="legacy-title"
      className="mx-auto max-w-6xl px-5 py-24 md:px-10"
    >
      <h2 id="legacy-title" className="font-display text-4xl tracking-tight md:text-5xl">
        {t('legacy.title')}
      </h2>
      <p className="text-ink-soft mt-3 max-w-xl">{t('legacy.subtitle')}</p>
      <ol className="mt-10 grid gap-3 md:grid-cols-2">
        {chapters.map((chapter) => (
          <li
            key={chapter.slug}
            className="glass-strong flex gap-4 rounded-2xl border border-white/70 p-5 shadow-sm"
          >
            <span
              className="mt-1.5 size-3 shrink-0 rounded-full"
              style={{ backgroundColor: chapter.brand.color }}
            />
            <span>
              <span className="text-ink-soft block text-xs">{chapter.company}</span>
              <span className="font-display block text-xl">{chapter.legacy.title}</span>
              <span className="text-ink-soft mt-1 block text-justify text-sm leading-relaxed hyphens-auto">
                {chapter.legacy.description}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
