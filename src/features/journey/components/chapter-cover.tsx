import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { cn } from '@/shared/utils/cn';
import { ClientBadge } from '@/features/journey/components/client-badge';
import { ImpactStatement } from '@/features/journey/components/impact-statement';
import { CompanyLogo } from '@/shared/components/company-logo';
import { chapterPeriodText } from '@/shared/utils/format-period';

/**
 * Props de {@link ChapterCover}.
 */
interface ChapterCoverProps {
  readonly chapter: Chapter;
  /** Texto de número de capítulo ("Capítulo 0", "Capítulo 2 de 5"). */
  readonly label: string;
  /** El logo pasa de escala de grises a color al estar activo. */
  readonly isActive: boolean;
}

/**
 * Portada del capítulo en celular y tableta: número, logo, empresa, fechas, rol y resultado
 * principal.
 */
export function ChapterCover({ chapter, label, isActive }: ChapterCoverProps): ReactNode {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <header className="flex flex-col gap-4">
      <p className="text-ink-soft text-xs font-semibold tracking-[0.2em] uppercase">{label}</p>
      <div className="flex items-center gap-4 sm:gap-5">
        <div
          className={cn(
            'font-display @container relative grid aspect-square w-16 shrink-0 place-items-center overflow-hidden rounded-2xl text-2xl font-semibold text-white shadow-lg transition-[filter,transform] duration-700 sm:w-20',
            isActive ? 'scale-100 grayscale-0' : 'scale-95 grayscale',
          )}
          style={{ backgroundColor: chapter.brand.color }}
          aria-hidden="true"
        >
          <CompanyLogo brand={chapter.brand} sizes="96px" />
        </div>
        <div className="min-w-0">
          <h3 className="text-ink font-display text-[clamp(1.75rem,7vw,3rem)] leading-[1.08] tracking-tight text-balance">
            {chapter.company}
          </h3>
          <p className="text-ink-soft mt-1 text-sm tabular-nums">
            {chapterPeriodText(chapter, t('common.present'), locale)}
          </p>
        </div>
      </div>
      <div>
        <p className="text-ink text-lg">{chapter.role}</p>
        {chapter.client && <ClientBadge client={chapter.client} className="mt-3" />}
      </div>
      <ImpactStatement chapter={chapter} className="mt-2" />
    </header>
  );
}
