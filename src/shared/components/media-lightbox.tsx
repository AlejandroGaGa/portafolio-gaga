'use client';

import Image from '@/shared/components/loading-image';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useEffectEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { HobbyMediaKind } from '@/core/enums/hobby-media-kind.enum';
import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';
import { ChevronIcon } from '@/shared/components/chevron-icon';

/** Distancia mínima de arrastre (px) para cambiar de elemento. */
const SWIPE_DISTANCE = 60;
/** Arrastre vertical (px) o velocidad (px/s) para cerrar el visor. */
const DISMISS_DISTANCE = 120;
const DISMISS_VELOCITY = 600;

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
  return (
    <LightboxPortal
      items={items}
      index={index}
      count={count}
      label={t('label')}
      closeLabel={t('close')}
      previousLabel={t('previous')}
      nextLabel={t('next')}
      go={go}
      close={close}
    />
  );
}

interface LightboxPortalProps {
  readonly items: readonly HobbyMedia[];
  readonly index: number | null;
  readonly count: number;
  readonly label: string;
  readonly closeLabel: string;
  readonly previousLabel: string;
  readonly nextLabel: string;
  readonly go: (step: number) => void;
  readonly close: () => void;
}

/**
 * Contenido del visor. Arrastrar en horizontal cambia de foto; arrastrar hacia arriba o
 * abajo la va soltando (el fondo se aclara) y, pasado un umbral, la lanza fuera y cierra.
 */
function LightboxPortal(props: LightboxPortalProps): ReactNode {
  const { items, index, count, go, close } = props;
  const dragY = useMotionValue(0);
  const backdrop = useTransform(dragY, [-320, 0, 320], [0.15, 0.9, 0.15]);
  const scale = useTransform(dragY, [-320, 0, 320], [0.85, 1, 0.85]);
  const backgroundColor = useTransform(backdrop, (alpha) => `rgb(0 0 0 / ${String(alpha)})`);

  useEffect(() => {
    dragY.set(0);
  }, [index, dragY]);
  const item = index === null ? undefined : items[index];
  const attributes = { 'data-scroll-x': '', 'data-lenis-prevent': '' };

  const onDragEnd = (_: unknown, info: PanInfo): void => {
    const isVertical = Math.abs(info.offset.y) > Math.abs(info.offset.x);
    if (isVertical) {
      const shouldClose =
        Math.abs(info.offset.y) > DISMISS_DISTANCE || Math.abs(info.velocity.y) > DISMISS_VELOCITY;
      if (shouldClose) {
        const direction = info.offset.y > 0 ? 1 : -1;
        void animate(dragY, direction * window.innerHeight, {
          duration: 0.28,
          ease: 'easeIn',
        }).then(close);
      } else {
        void animate(dragY, 0, { type: 'spring', stiffness: 400, damping: 32 });
      }
      return;
    }
    if (count > 1 && info.offset.x < -SWIPE_DISTANCE) go(1);
    else if (count > 1 && info.offset.x > SWIPE_DISTANCE) go(-1);
  };

  return createPortal(
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          {...attributes}
          role="dialog"
          aria-modal="true"
          aria-label={props.label}
          className="fixed inset-0 z-[70] flex flex-col text-white backdrop-blur-sm"
          style={{ backgroundColor }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <div className="lefty:flex-row-reverse lg:lefty:flex-row flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-2">
            <p className="text-sm text-white/70 tabular-nums">
              {index + 1} / {count}
            </p>
            <button
              type="button"
              aria-label={props.closeLabel}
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
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{ y: dragY, scale }}
                drag={item.kind === HobbyMediaKind.IMAGE}
                dragDirectionLock
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={{ left: 0.6, right: 0.6, top: 1, bottom: 1 }}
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
                    loaderClassName="text-white"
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
                  label={props.previousLabel}
                  side="left"
                  onClick={() => {
                    go(-1);
                  }}
                />
                <ArrowButton
                  label={props.nextLabel}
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
