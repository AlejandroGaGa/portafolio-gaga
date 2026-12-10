'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useRef, useState, type ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { ChapterCoverInfo } from '@/features/journey/components/chapter-cover-info';
import { useMediaQuery } from '@/shared/hooks/use-media-query.hook';
import { ChapterObject } from '@/features/journey/components/chapter-object';
import { chapterPeriodText } from '@/shared/utils/format-period';
import { cn } from '@/shared/utils/cn';

/**
 * Props de {@link MobileChapterCarousel}.
 */
interface MobileChapterCarouselProps {
  readonly chapters: readonly Chapter[];
  /** Capítulo abierto en el detalle: su logo "viaja" al detalle (layoutId compartido). */
  readonly openIndex: number;
  readonly onOpen: (slug: string) => void;
}

/**
 * La galería de escritorio llevada al móvil: los logos como objetos protagonistas en un
 * carrusel deslizable, con la empresa y las fechas grandes arriba.
 *
 * @remarks
 * El capítulo del centro se ve a color y a tamaño completo; los demás, en gris y más
 * pequeños, igual que en escritorio. Al tocarlo, el logo viaja al detalle.
 */
export function MobileChapterCarousel({
  chapters,
  openIndex,
  onOpen,
}: MobileChapterCarouselProps): ReactNode {
  const t = useTranslations();
  // Solo la vista visible comparte la animación con el detalle: dos layoutId iguales se ocultan.
  const isMobile = !useMediaQuery('(min-width: 64rem)');
  const locale = useLocale();
  const trackRef = useRef<HTMLOListElement>(null);
  const [current, setCurrent] = useState(0);
  const [hasSwiped, setSwiped] = useState(false);
  const chapter = chapters[current];

  const onScroll = (): void => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let nearest = 0;
    let distance = Number.POSITIVE_INFINITY;
    [...track.children].forEach((child, index) => {
      if (!(child instanceof HTMLElement)) return;
      const gap = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center);
      if (gap < distance) {
        distance = gap;
        nearest = index;
      }
    });
    setCurrent(nearest);
    if (track.scrollLeft > 8) setSwiped(true);
  };

  const goTo = (index: number): void => {
    const track = trackRef.current;
    const card = track?.children[index];
    if (!track || !(card instanceof HTMLElement)) return;
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="timeline"
      aria-label={t('gallery.label')}
      className="flex min-h-dvh scroll-mt-0 flex-col justify-center gap-6 overflow-hidden pt-24 pb-10 lg:hidden"
    >
      <div className="min-h-[7rem] px-6 sm:px-8">
        <p className="eyebrow">{t('timeline.title')}</p>
        <AnimatePresence mode="wait" initial={false}>
          {chapter && (
            <motion.div
              key={chapter.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
              aria-live="polite"
            >
              <p className="font-display mt-4 text-[2rem] leading-tight tracking-tight">
                {chapter.company}
              </p>
              <p className="text-ink-soft font-display text-xl tracking-tight tabular-nums">
                {chapterPeriodText(chapter, t('common.present'), locale)}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ol
        ref={trackRef}
        onScroll={onScroll}
        data-scroll-x=""
        className="flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto overscroll-x-contain px-[16vw] py-6 [&::-webkit-scrollbar]:hidden"
      >
        {chapters.map((item, index) => {
          const isActive = index === current;
          return (
            <li
              key={item.slug}
              className={cn(
                'relative w-[68vw] max-w-xs shrink-0 snap-center transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                isActive ? 'scale-100 opacity-100' : 'scale-[0.82] opacity-50',
              )}
            >
              <button
                type="button"
                onClick={() => {
                  if (isActive) onOpen(item.slug);
                  else goTo(index);
                }}
                aria-label={t('gallery.open', {
                  index: index + 1,
                  company: item.company,
                  role: item.role,
                })}
                className="flex aspect-[4/5] w-full flex-col justify-start overflow-hidden rounded-[2rem] bg-[#141210] shadow-[0_30px_60px_-30px_rgb(29_26_22/0.45)]"
              >
                {index !== openIndex && (
                  <ChapterObject
                    asCover
                    shared={isMobile}
                    chapter={item}
                    isActive={isActive}
                    className="w-full"
                  />
                )}
              </button>
              {index !== openIndex && <ChapterCoverInfo chapter={item} showChallenge={isActive} />}
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col items-center gap-4 px-6 sm:px-8">
        <div className="flex gap-1.5">
          {chapters.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              aria-label={item.company}
              aria-current={index === current}
              onClick={() => {
                goTo(index);
              }}
              className="tap-area grid h-6 place-items-center"
            >
              <span
                className={cn(
                  'block h-1.5 rounded-full transition-all duration-500',
                  index === current ? 'bg-ink w-6' : 'bg-ink/20 w-1.5',
                )}
              />
            </button>
          ))}
        </div>
        <p className="text-ink-soft flex items-center gap-2 text-xs tracking-[0.15em] uppercase">
          {!hasSwiped && (
            <span aria-hidden="true" className="bg-ink/15 relative block h-1.5 w-8 rounded-full">
              <motion.span
                className="bg-ink absolute top-0 left-0 block size-1.5 rounded-full"
                animate={{ x: [0, 26, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          )}
          {t('timeline.mobileHint')}
        </p>
      </div>
    </section>
  );
}
