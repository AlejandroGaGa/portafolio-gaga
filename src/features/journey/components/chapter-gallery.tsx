'use client';

import { useLocale, useTranslations } from 'next-intl';
import { AnimatePresence, motion, type MotionValue } from 'motion/react';
import type { ReactNode, RefObject } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { ChapterTag } from '@/features/journey/components/chapter-tag';
import { ClientBadge } from '@/features/journey/components/client-badge';
import { ChallengeButton } from '@/features/journey/components/challenge-button';
import { ChapterObject } from '@/features/journey/components/chapter-object';
import { LEADERSHIP_STAGES } from '@/features/journey/registry/career-stages';
import { cn } from '@/shared/utils/cn';
import { chapterNumbering } from '@/shared/utils/chapter-numbering';
import { formatPeriod } from '@/shared/utils/format-period';

/**
 * Props de {@link ChapterGallery}.
 */
interface ChapterGalleryProps {
  readonly chapters: readonly Chapter[];
  readonly sectionRef: RefObject<HTMLElement | null>;
  readonly trackRef: RefObject<HTMLOListElement | null>;
  readonly x: MotionValue<number>;
  readonly travel: number;
  readonly activeIndex: number;
  /** Capítulo abierto en detalle; su objeto se oculta para "viajar" al detalle. */
  readonly openIndex: number;
  readonly onOpen: (slug: string) => void;
  readonly onFocusIndex: (index: number) => void;
}

/**
 * Galería horizontal de escritorio: el scroll vertical desplaza los logos de izquierda a derecha.
 *
 * @remarks
 * Inspirada en portafolios de producto: objetos flotando sin tarjetas y un titular que cambia
 * con el capítulo centrado. Cada logo es un botón que abre el detalle.
 */
export function ChapterGallery(props: ChapterGalleryProps): ReactNode {
  const t = useTranslations();
  const locale = useLocale();
  const { chapters, sectionRef, trackRef, x, travel, activeIndex, openIndex, onOpen } = props;
  const current = chapters[Math.max(0, activeIndex)];

  return (
    <section
      id="chapters"
      ref={sectionRef}
      aria-label={t('gallery.label')}
      className="relative hidden lg:block"
      style={{ height: `calc(100dvh + ${String(travel)}px)` }}
    >
      <div className="sticky top-0 flex h-dvh flex-col overflow-hidden pt-28 pb-12">
        <div className="flex items-start justify-between gap-8 px-[8vw]">
          <AnimatePresence mode="wait" initial={false}>
            {current && (
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                aria-live="polite"
              >
                <p className="font-display text-4xl leading-tight tracking-tight xl:text-5xl">
                  {current.company}
                </p>
                <p className="text-ink-soft font-display text-4xl leading-tight tracking-tight tabular-nums xl:text-5xl">
                  {current.periodLabel ?? formatPeriod(current.period, t('common.present'), locale)}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.ol
          ref={trackRef}
          style={{ x }}
          className="flex flex-1 items-center gap-[12vw] pl-[8vw] will-change-transform"
        >
          {chapters.map((chapter, index) => {
            const isLeadership = LEADERSHIP_STAGES.has(chapter.stage);
            return (
              <li key={chapter.slug} className="shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    onOpen(chapter.slug);
                  }}
                  onFocus={() => {
                    props.onFocusIndex(index);
                  }}
                  aria-label={t('gallery.open', {
                    index: chapterNumbering(chapters, index).number,
                    company: chapter.company,
                    role: chapter.role,
                  })}
                  className={cn(
                    'group flex cursor-pointer flex-col items-center gap-6 rounded-[2rem] outline-offset-8 transition-transform duration-500 hover:-translate-y-2',
                    isLeadership ? 'w-[clamp(18rem,26vw,26rem)]' : 'w-[clamp(13rem,18vw,19rem)]',
                  )}
                >
                  <div className="aspect-square w-full">
                    {index !== openIndex && (
                      <ChapterObject
                        chapter={chapter}
                        isActive={index === activeIndex}
                        className="w-full group-hover:grayscale-0"
                      />
                    )}
                  </div>
                  <span className="text-ink-soft group-hover:text-ink text-sm transition-colors">
                    {chapter.role}
                  </span>
                  {chapter.client && <ClientBadge client={chapter.client} />}
                  <ChapterTag tag={chapter.tag} />
                </button>
                {chapter.challenge && (
                  <div className="mt-4 flex justify-center">
                    <ChallengeButton slug={chapter.slug} />
                  </div>
                )}
              </li>
            );
          })}
          {/* Espaciador final: el padding de una pista flex no cuenta en scrollWidth. */}
          <li aria-hidden="true" className="w-[16vw] shrink-0" />
        </motion.ol>

        <p className="text-ink-soft px-[8vw] text-xs tracking-[0.2em] uppercase">
          {t('gallery.hint')}
        </p>
      </div>
    </section>
  );
}
