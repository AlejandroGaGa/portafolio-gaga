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
    >
      {/* Fondo con el color del tema; se funde al abrir y cerrar. */}
      <motion.div
        aria-hidden="true"
        className="bg-cream absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
      />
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
          {/* Espacio para que el final no quede bajo los controles fijos del celular. */}
          <div aria-hidden="true" className="h-36 lg:hidden" />
        </motion.div>
      </AnimatePresence>

      <button
        ref={backRef}
        type="button"
        onClick={onClose}
        aria-label={t('back')}
        className="text-ink-soft hover:text-ink lefty:right-auto lefty:left-4 bg-surface/90 hover:bg-surface fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-20 grid size-14 place-items-center rounded-full shadow-lg backdrop-blur-md transition lg:top-6 lg:right-auto lg:bottom-auto lg:left-6 lg:size-12"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-7 fill-none stroke-current stroke-[1.25]"
          aria-hidden="true"
        >
          <path d="M15 4 7 12l8 8" />
        </svg>
      </button>

      <ThumbChapterSwitch
        previous={previous}
        next={next}
        onOpen={onOpen}
        previousLabel={t('previousShort')}
        nextLabel={t('nextChapter')}
      />

      <DetailPager chapters={chapters} index={index} onOpen={onOpen} />
    </motion.div>
  );
}

interface ThumbChapterSwitchProps {
  readonly previous: Chapter | undefined;
  readonly next: Chapter | undefined;
  readonly onOpen: (slug: string) => void;
  readonly previousLabel: string;
  readonly nextLabel: string;
}

/**
 * Controles de capítulo anterior y siguiente al alcance del pulgar (móvil y tableta):
 * se apilan sobre el botón de volver, del lado de la mano dominante.
 */
function ThumbChapterSwitch({
  previous,
  next,
  onOpen,
  previousLabel,
  nextLabel,
}: ThumbChapterSwitchProps): ReactNode {
  const items = [
    { chapter: previous, label: previousLabel, path: 'M15 5 8 12l7 7' },
    { chapter: next, label: nextLabel, path: 'm9 5 7 7-7 7' },
  ];
  return (
    <div className="lefty:right-auto lefty:left-4 bg-surface/90 fixed right-4 bottom-[calc(max(1.25rem,env(safe-area-inset-bottom))+4.25rem)] z-20 flex overflow-hidden rounded-full shadow-lg backdrop-blur-md lg:hidden">
      {items.map(({ chapter, label, path }) => (
        <button
          key={label}
          type="button"
          disabled={!chapter}
          aria-label={chapter ? `${label}: ${chapter.company}` : label}
          onClick={() => {
            if (chapter) onOpen(chapter.slug);
          }}
          className="text-ink active:bg-surface grid size-12 place-items-center transition disabled:opacity-25"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5 fill-none stroke-current stroke-2"
            aria-hidden="true"
          >
            <path d={path} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ))}
    </div>
  );
}
