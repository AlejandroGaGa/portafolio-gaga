'use client';

import { useEffect, useEffectEvent, useRef, type RefObject } from 'react';

/** Pausa tras cambiar de capítulo, para que un mismo gesto no salte dos capítulos. */
const COOLDOWN_MS = 900;
/** Desplazamiento acumulado (rueda o gesto) necesario para cambiar de capítulo. */
const SWIPE_THRESHOLD = 140;
/** Distancia (px) sobre el aviso del siguiente capítulo al regresar desde él. */
const END_MARGIN = 48;

/**
 * Opciones de {@link useDetailScrollNavigation}.
 */
export interface DetailScrollNavigationOptions {
  /** Identificador del capítulo abierto; al cambiar, se reinician los gestos. */
  readonly key: string;
  /** Abre el siguiente capítulo; `undefined` en el último. */
  readonly onNext: (() => void) | undefined;
  /** Abre el capítulo anterior; `undefined` en el primero. */
  readonly onPrevious: (() => void) | undefined;
  /**
   * Al volver al capítulo anterior, empieza al final de su lectura (justo antes del aviso
   * del siguiente), como si se regresara por el mismo camino.
   */
  readonly startAtEnd?: boolean;
}

/**
 * Referencias que conecta el componente de detalle.
 */
export interface DetailScrollNavigationRefs {
  /** Panel con scroll vertical del capítulo actual. */
  readonly containerRef: RefObject<HTMLDivElement | null>;
  /** Bloque final; al verse completo, abre el siguiente capítulo. */
  readonly sentinelRef: RefObject<HTMLDivElement | null>;
}

/**
 * Cambia de capítulo con el scroll y gestos horizontales dentro de la vista de detalle.
 *
 * @remarks
 * - Bajar hasta el final abre el siguiente; tirar hacia arriba desde el tope, el anterior.
 * - Deslizar en horizontal (trackpad o táctil) y las flechas izquierda y derecha también navegan.
 * Los componentes deben ofrecer además controles visibles como alternativa.
 */
export function useDetailScrollNavigation({
  key,
  onNext,
  onPrevious,
  startAtEnd = false,
}: DetailScrollNavigationOptions): DetailScrollNavigationRefs {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const readyAtRef = useRef(0);
  const go = useEffectEvent((direction: 1 | -1) => {
    if (Date.now() < readyAtRef.current) return;
    readyAtRef.current = Date.now() + COOLDOWN_MS;
    if (direction === 1) onNext?.();
    else onPrevious?.();
  });

  useEffect(() => {
    readyAtRef.current = Date.now() + COOLDOWN_MS;
    const container = containerRef.current;
    const sentinel = sentinelRef.current;
    if (!container) return undefined;
    if (startAtEnd && sentinel) {
      const sentinelTop =
        sentinel.getBoundingClientRect().top -
        container.getBoundingClientRect().top +
        container.scrollTop;
      container.scrollTop = Math.max(0, sentinelTop - container.clientHeight - END_MARGIN);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting === true) go(1);
      },
      { root: container, threshold: 0.9 },
    );
    if (sentinel) observer.observe(sentinel);

    let pullY = 0;
    let pullX = 0;
    let start = { x: 0, y: 0 };
    const accumulate = (dx: number, dy: number): void => {
      const horizontal = Math.abs(dx) > Math.abs(dy);
      pullX = horizontal ? pullX + dx : 0;
      pullY = !horizontal && container.scrollTop <= 0 && dy < 0 ? pullY - dy : 0;
      if (Math.abs(pullX) > SWIPE_THRESHOLD) {
        go(pullX > 0 ? 1 : -1);
        pullX = 0;
      } else if (pullY > SWIPE_THRESHOLD) {
        go(-1);
        pullY = 0;
      }
    };
    // Las tiras de fotos y videos tienen scroll horizontal propio: no cambian de capítulo.
    const inOwnScroll = (target: EventTarget | null): boolean =>
      target instanceof Element && target.closest('[data-scroll-x]') !== null;
    const onWheel = (event: WheelEvent): void => {
      if (inOwnScroll(event.target)) return;
      accumulate(event.deltaX, event.deltaY);
    };
    const onTouchStart = (event: TouchEvent): void => {
      const touch = event.touches[0];
      start = { x: touch?.clientX ?? 0, y: touch?.clientY ?? 0 };
      pullX = 0;
      pullY = 0;
    };
    const onTouchMove = (event: TouchEvent): void => {
      if (inOwnScroll(event.target)) return;
      const touch = event.touches[0];
      if (!touch) return;
      pullX = 0;
      pullY = 0;
      accumulate(start.x - touch.clientX, start.y - touch.clientY);
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    };

    container.addEventListener('wheel', onWheel, { passive: true });
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      observer.disconnect();
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [key]);

  return { containerRef, sentinelRef };
}
