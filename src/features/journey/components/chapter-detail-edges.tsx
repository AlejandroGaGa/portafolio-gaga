'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode, RefObject } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { chapterNumbering } from '@/shared/utils/chapter-numbering';
import { CompanyLogo } from '@/shared/components/company-logo';

/**
 * Props de {@link DetailPreviousLink}.
 */
interface DetailPreviousLinkProps {
  readonly chapter: Chapter | undefined;
  readonly onOpen: (slug: string) => void;
}

/**
 * Enlace discreto al capítulo anterior, en el borde superior del detalle.
 *
 * @remarks
 * Alternativa visible al gesto de tirar hacia arriba desde el tope.
 */
export function DetailPreviousLink({ chapter, onOpen }: DetailPreviousLinkProps): ReactNode {
  const t = useTranslations('detail');
  // Sin capítulo anterior se reserva el mismo alto, para no pegar el título al botón de regreso.
  if (!chapter) return <div aria-hidden="true" className="h-8 lg:h-[4.25rem]" />;

  return (
    <>
      <div aria-hidden="true" className="h-8 lg:hidden" />
      <button
        type="button"
        onClick={() => {
          onOpen(chapter.slug);
        }}
        className="text-ink-soft hover:text-ink hover:bg-surface mx-auto mt-6 hidden min-h-11 items-center gap-2 rounded-full px-4 text-xs tracking-[0.15em] uppercase transition lg:flex"
      >
        {t('previousChapter', { company: chapter.company })}
      </button>
    </>
  );
}

/**
 * Props de {@link DetailNextTeaser}.
 */
interface DetailNextTeaserProps {
  readonly chapter: Chapter | undefined;
  /** Se observa: al verse completo, el detalle avanza al siguiente capítulo. */
  readonly sentinelRef: RefObject<HTMLDivElement | null>;
  readonly onOpen: (slug: string) => void;
  readonly onClose: () => void;
}

/**
 * Bloque final del detalle: anticipa el siguiente capítulo y se abre al llegar a él.
 * En el último capítulo, cierra el recorrido.
 */
export function DetailNextTeaser({
  chapter,
  sentinelRef,
  onOpen,
  onClose,
}: DetailNextTeaserProps): ReactNode {
  const t = useTranslations('detail');

  if (!chapter) {
    return (
      <div className="flex min-h-[50dvh] flex-col items-center justify-center gap-4 px-8 text-center">
        <p className="text-ink-soft text-xs tracking-[0.2em] uppercase">{t('end')}</p>
        <p className="font-display text-3xl">{t('endText')}</p>
        <button
          type="button"
          onClick={onClose}
          className="bg-ink text-cream mt-4 flex min-h-12 w-full items-center justify-center rounded-full px-6 font-medium sm:inline-flex sm:w-auto"
        >
          {t('back')}
        </button>
      </div>
    );
  }

  return (
    <div
      ref={sentinelRef}
      className="flex min-h-[70dvh] flex-col items-center justify-center gap-5 px-8 pb-16 text-center"
    >
      <p className="text-ink-soft text-xs tracking-[0.2em] uppercase">{t('nextChapter')}</p>
      <div
        aria-hidden="true"
        className="@container relative grid size-24 place-items-center overflow-hidden rounded-[22%] opacity-80 shadow-xl grayscale"
        style={{ backgroundColor: chapter.brand.color }}
      >
        <CompanyLogo brand={chapter.brand} sizes="96px" />
      </div>
      <p className="font-display text-4xl tracking-tight md:text-5xl">{chapter.company}</p>
      <p className="text-ink-soft">{chapter.role}</p>
      <button
        type="button"
        onClick={() => {
          onOpen(chapter.slug);
        }}
        className="text-ink-soft hover:text-ink hover:bg-surface mt-2 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm transition"
      >
        <span className="sr-only">{t('goTo', { company: chapter.company })}</span>
        <span aria-hidden="true">{t('keepScrolling')}</span>
      </button>
    </div>
  );
}

/**
 * Props de {@link DetailPager}.
 */
interface DetailPagerProps {
  readonly chapters: readonly Chapter[];
  readonly index: number;
  readonly onOpen: (slug: string) => void;
}

/**
 * Indicador horizontal de capítulos en el detalle; cada punto lleva a su capítulo.
 */
export function DetailPager({ chapters, index, onOpen }: DetailPagerProps): ReactNode {
  const t = useTranslations();

  return (
    <nav
      aria-label={t('header.chapters')}
      className="lefty:justify-end lefty:pr-4 lefty:pl-[5.5rem] fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-10 flex justify-start pr-[5.5rem] pl-4 lg:justify-center lg:px-4"
    >
      <span
        aria-hidden="true"
        className="from-cream via-cream/90 pointer-events-none absolute inset-x-0 -bottom-[max(1.25rem,env(safe-area-inset-bottom))] -z-10 h-48 bg-linear-to-t to-transparent lg:hidden"
      />
      <ol className="bg-surface/95 flex h-14 max-w-full items-center gap-0.5 rounded-full px-2 shadow-md backdrop-blur-md sm:gap-1 lg:h-auto lg:py-1">
        {chapters.map((chapter, i) => (
          <li key={chapter.slug}>
            <button
              type="button"
              aria-label={chapter.company}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => {
                onOpen(chapter.slug);
              }}
              className="grid size-7 place-items-center rounded-full sm:size-8"
            >
              <span
                className="block h-1.5 rounded-full transition-all duration-500"
                style={{
                  width: i === index ? '1.5rem' : '0.375rem',
                  backgroundColor: i === index ? 'var(--color-ink)' : 'rgb(20 18 16 / 0.2)',
                }}
              />
            </button>
          </li>
        ))}
        <li className="text-ink-soft pr-2 pl-1 text-xs tabular-nums">
          {Math.max(0, chapterNumbering(chapters, index).number)}/
          {chapterNumbering(chapters, index).total}
        </li>
      </ol>
    </nav>
  );
}
