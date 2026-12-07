import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { Link } from '@/i18n/navigation';
import { CompanyLogo } from '@/shared/components/company-logo';
import { chapterNumbering } from '@/shared/utils/chapter-numbering';
import { chapterPeriodText } from '@/shared/utils/format-period';

/**
 * Props de {@link JourneyTimeline}.
 */
interface JourneyTimelineProps {
  readonly chapters: readonly Chapter[];
  readonly onNavigate: (id: string) => void;
}

/**
 * Línea de tiempo compacta: las seis empresas de un vistazo, con acceso directo.
 */
export function JourneyTimeline({ chapters, onNavigate }: JourneyTimelineProps): ReactNode {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <section
      id="timeline"
      aria-labelledby="timeline-title"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:px-10"
    >
      <h2 id="timeline-title" className="font-display text-3xl tracking-tight md:text-4xl">
        {t('timeline.title')}
      </h2>
      <ol className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {chapters.map((chapter, index) => (
          <li key={chapter.slug}>
            <Link
              href={`/journey/${chapter.slug}`}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(chapter.slug);
              }}
              className="glass-strong group flex min-h-20 items-center gap-4 rounded-2xl border border-white/70 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span
                className="font-display @container relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl font-semibold text-white grayscale transition group-hover:grayscale-0"
                style={{ backgroundColor: chapter.brand.color }}
                aria-hidden="true"
              >
                <CompanyLogo brand={chapter.brand} sizes="44px" />
              </span>
              <span className="min-w-0">
                <span className="text-ink-soft block text-xs tabular-nums">
                  0{chapterNumbering(chapters, index).number} ·{' '}
                  {chapterPeriodText(chapter, t('common.present'), locale)}
                </span>
                <span className="block truncate font-medium">{chapter.company}</span>
                <span className="text-ink-soft block truncate text-sm">{chapter.role}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
