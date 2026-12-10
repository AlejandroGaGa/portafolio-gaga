'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { ChapterDetailPanel } from '@/features/journey/components/chapter-detail-panel';
import { DetailPager } from '@/features/journey/components/chapter-detail-edges';
import { useDetailFocus } from '@/features/journey/hooks/use-detail-focus.hook';
import { useDetailScrollNavigation } from '@/features/journey/hooks/use-detail-scroll-navigation.hook';
import { useSlideDirection } from '@/features/journey/hooks/use-slide-direction.hook';
import { AmbientBackground } from '@/shared/components/ambient-background';

/**
 * Props de {@link ChapterDetail}.
 */
interface ChapterDetailProps {
  readonly chapters: readonly Chapter[];
  readonly index: number;
  readonly onOpen: (slug: string) => void;
  readonly onClose: () => void;
}

/** Deslizamiento horizontal entre capítulos: entra por un lado y sale por el otro. */
const SLIDE = {
  enter: (direction: number) => ({
    x: `${String(direction * 100)}%`,
    opacity: direction === 0 ? 0 : 1,
  }),
  center: { x: '0%', opacity: 1 },
  exit: (direction: number) => ({
    x: `${String(direction * -100)}%`,
    opacity: direction === 0 ? 0 : 1,
  }),
};

/**
 * Vista de detalle a pantalla completa, con los capítulos dispuestos en horizontal.
 *
 * @remarks
 * Cada capítulo se lee con scroll vertical; al terminar, el siguiente entra deslizándose
 * desde la derecha (y el anterior desde la izquierda al tirar hacia arriba desde el tope).
 */
export function ChapterDetail({ chapters, index, onOpen, onClose }: ChapterDetailProps): ReactNode {
  const t = useTranslations('detail');
  const chapter = chapters[index];
  const previous = chapters[index - 1];
  const next = chapters[index + 1];
  const direction = useSlideDirection(index);
  const backRef = useDetailFocus(chapter !== undefined, onClose);
  const { containerRef, sentinelRef } = useDetailScrollNavigation({
    key: chapter?.slug ?? '',
    onNext: next
      ? () => {
          onOpen(next.slug);
        }
      : undefined,
    onPrevious: previous
      ? () => {
          onOpen(previous.slug);
        }
      : undefined,
    startAtEnd: direction < 0,
  });
  if (!chapter) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="chapter-detail-title"
      data-lenis-prevent
      className="fixed inset-0 isolate z-50 overflow-hidden"
      initial={{ backgroundColor: 'rgb(250 246 239 / 0)' }}
      animate={{ backgroundColor: 'rgb(250 246 239 / 1)' }}
      exit={{ backgroundColor: 'rgb(250 246 239 / 0)', transition: { duration: 0.3 } }}
    >
      <AmbientBackground color={chapter.brand.color} />
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={chapter.slug}
          ref={containerRef}
          custom={direction}
          variants={SLIDE}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'spring', stiffness: 220, damping: 32 },
            opacity: { duration: 0.3 },
          }}
          className="absolute inset-0 overflow-x-hidden overflow-y-auto overscroll-contain"
        >
          <ChapterDetailPanel
            chapters={chapters}
            index={index}
            sharedObject={direction === 0}
            sentinelRef={sentinelRef}
            onOpen={onOpen}
            onClose={onClose}
          />
        </motion.div>
      </AnimatePresence>

      <button
        ref={backRef}
        type="button"
        onClick={onClose}
        aria-label={t('back')}
        className="text-ink-soft hover:text-ink fixed top-4 left-4 z-10 grid size-12 place-items-center rounded-full bg-white/70 shadow-sm backdrop-blur-md transition hover:bg-white md:top-6 md:left-6"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-7 fill-none stroke-current stroke-[1.25]"
          aria-hidden="true"
        >
          <path d="M15 4 7 12l8 8" />
        </svg>
      </button>

      <DetailPager chapters={chapters} index={index} onOpen={onOpen} />
    </motion.div>
  );
}
