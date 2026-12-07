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
  if (!chapter) return <div aria-hidden="true" className="h-[8.75rem] md:h-[4.25rem]" />;

  return (
    <button
      type="button"
      onClick={() => {
        onOpen(chapter.slug);
      }}
      className="text-ink-soft hover:text-ink mx-auto mt-20 flex min-h-11 items-center gap-2 rounded-full px-4 text-xs tracking-[0.15em] uppercase transition hover:bg-white md:mt-6"
    >
      {t('previousChapter', { company: chapter.company })}
    </button>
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
        className="text-ink-soft hover:text-ink mt-2 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm transition hover:bg-white"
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
      className="fixed inset-x-0 bottom-5 z-10 flex justify-center pb-[env(safe-area-inset-bottom)]"
    >
      <ol className="flex items-center gap-1 rounded-full bg-white/85 px-2 py-1 shadow-md">
        {chapters.map((chapter, i) => (
          <li key={chapter.slug}>
            <button
              type="button"
              aria-label={chapter.company}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => {
                onOpen(chapter.slug);
              }}
              className="grid size-8 place-items-center rounded-full"
            >
              <span
                className="block h-1.5 rounded-full transition-all duration-500"
                style={{
                  width: i === index ? '1.5rem' : '0.375rem',
                  backgroundColor: i === index ? chapter.brand.color : 'rgb(29 26 22 / 0.25)',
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
