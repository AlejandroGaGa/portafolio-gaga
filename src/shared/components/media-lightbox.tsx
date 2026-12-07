'use client';

import Image from 'next/image';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useEffectEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { HobbyMediaKind } from '@/core/enums/hobby-media-kind.enum';
import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';
import { ChevronIcon } from '@/shared/components/chevron-icon';

/** Distancia mínima de arrastre (px) para cambiar de elemento. */
const SWIPE_DISTANCE = 60;

/**
 * Props de {@link MediaLightbox}.
 */
interface MediaLightboxProps {
  readonly items: readonly HobbyMedia[];
  /** Elemento abierto; `null` mantiene el visor cerrado. */
  readonly index: number | null;
  readonly onIndexChange: (index: number | null) => void;
}

/**
 * Visor a pantalla completa para fotos y videos, con teclado, flechas y gesto de deslizar.
 *
 * @remarks
 * Se monta en un portal y captura Escape y las flechas antes que el detalle de capítulo,
 * para no cerrarlo ni cambiar de empresa mientras se ve una foto.
 */
export function MediaLightbox({ items, index, onIndexChange }: MediaLightboxProps): ReactNode {
  const t = useTranslations('lightbox');
  const isOpen = index !== null;
  const count = items.length;

  const go = (step: number): void => {
    if (index === null) return;
    onIndexChange((index + step + count) % count);
  };
  const close = (): void => {
    onIndexChange(null);
  };

  /** Devuelve verdadero si la tecla tiene una acción en el visor. */
  const handleKey = useEffectEvent((key: string): boolean => {
    if (key === 'Escape') close();
    else if (key === 'ArrowRight') go(1);
    else if (key === 'ArrowLeft') go(-1);
    else return false;
    return true;
  });

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (!handleKey(event.key)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown, { capture: true });
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKeyDown, { capture: true });
    };
  }, [isOpen]);

  if (typeof document === 'undefined') return null;
  const item = index === null ? undefined : items[index];
  const attributes = { 'data-scroll-x': '', 'data-lenis-prevent': '' };

  const onDragEnd = (_: unknown, info: PanInfo): void => {
    if (info.offset.x < -SWIPE_DISTANCE) go(1);
    else if (info.offset.x > SWIPE_DISTANCE) go(-1);
  };

  return createPortal(
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          {...attributes}
          role="dialog"
          aria-modal="true"
          aria-label={t('label')}
          className="fixed inset-0 z-[70] flex flex-col bg-black/90 text-white backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <div className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-2">
            <p className="text-sm text-white/70 tabular-nums">
              {index + 1} / {count}
            </p>
            <button
              type="button"
              aria-label={t('close')}
              onClick={close}
              className="grid size-12 place-items-center rounded-full text-3xl leading-none hover:bg-white/10"
            >
              ×
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.src}
                className="relative size-full"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                drag={count > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={onDragEnd}
              >
                {item.kind === HobbyMediaKind.VIDEO ? (
                  <video
                    src={item.src}
                    poster={item.poster}
                    controls
                    autoPlay
                    playsInline
                    aria-label={item.alt}
                    onClick={(event) => {
                      event.stopPropagation();
                    }}
                    className="absolute inset-0 m-auto max-h-full max-w-full"
                  />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="100vw"
                    draggable={false}
                    onClick={(event) => {
                      event.stopPropagation();
                    }}
                    className="object-contain select-none"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {count > 1 && (
              <>
                <ArrowButton
                  label={t('previous')}
                  side="left"
                  onClick={() => {
                    go(-1);
                  }}
                />
                <ArrowButton
                  label={t('next')}
                  side="right"
                  onClick={() => {
                    go(1);
                  }}
                />
              </>
            )}
          </div>

          <p className="px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] text-center text-sm text-white/80">
            {item.alt}
          </p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

interface ArrowButtonProps {
  readonly label: string;
  readonly side: 'left' | 'right';
  readonly onClick: () => void;
}

function ArrowButton({ label, side, onClick }: ArrowButtonProps): ReactNode {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className={`absolute top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl hover:bg-white/20 sm:grid ${side === 'left' ? 'left-3' : 'right-3'}`}
    >
      <ChevronIcon direction={side} />
    </button>
  );
}
