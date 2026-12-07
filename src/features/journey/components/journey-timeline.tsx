import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { Link } from '@/i18n/navigation';
import { ChevronIcon } from '@/shared/components/chevron-icon';
import { CompanyLogo } from '@/shared/components/company-logo';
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
      className="mx-auto max-w-2xl scroll-mt-20 px-5 py-16 sm:px-8"
    >
      <h2 id="timeline-title" className="font-display text-3xl tracking-tight md:text-4xl">
        {t('timeline.title')}
      </h2>
      <p className="text-ink-soft mt-3 text-sm">{t('timeline.hint')}</p>
      <ol className="before:bg-ink/15 relative mt-10 flex flex-col gap-5 before:absolute before:top-4 before:bottom-4 before:left-[2.375rem] before:w-px">
        {chapters.map((chapter) => (
          <li key={chapter.slug} className="relative">
            <Link
              href={`/journey/${chapter.slug}`}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(chapter.slug);
              }}
              className="glass-strong group relative flex min-h-24 items-center gap-4 rounded-2xl border border-white/70 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span
                className="font-display @container relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl font-semibold text-white shadow-sm transition"
                style={{ backgroundColor: chapter.brand.color }}
                aria-hidden="true"
              >
                <CompanyLogo brand={chapter.brand} sizes="44px" />
              </span>
              <span className="min-w-0">
                <span className="text-ink-soft block text-xs tabular-nums">
                  {chapterPeriodText(chapter, t('common.present'), locale)}
                </span>
                <span className="block truncate text-lg font-medium">{chapter.company}</span>
                <span className="text-ink-soft block truncate text-sm">{chapter.role}</span>
              </span>
              <ChevronIcon
                direction="right"
                className="text-ink-soft ml-auto size-5 shrink-0 transition group-hover:translate-x-0.5"
              />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
