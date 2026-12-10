'use client';

import { useEffect, useRef, type RefObject } from 'react';

/** Píxeles por segundo del avance automático. */
const SPEED = 40;
/** Tras tocar o arrastrar, espera esto antes de volver a avanzar solo. */
const RESUME_MS = 2_500;

/**
 * Avanza solo un carrusel horizontal en bucle (el contenido va duplicado), pero deja
 * que la persona deslice, arrastre con el mouse o use la rueda tan rápido como quiera.
 */
export function useAutoScroll<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pausedUntil = 0;
    let isHover = false;
    let drag: { x: number; left: number } | null = null;
    let dragged = false;
    let last = performance.now();
    let carry = 0;
    let frame = 0;

    const pause = (): void => {
      pausedUntil = performance.now() + RESUME_MS;
    };
    const wrap = (): void => {
      const half = el.scrollWidth / 2;
      if (half <= 0) return;
      if (el.scrollLeft >= half) el.scrollLeft -= half;
      else if (el.scrollLeft <= 0) el.scrollLeft += half;
    };
    const tick = (now: number): void => {
      const dt = Math.min(64, now - last);
      last = now;
      if (!reduced && !isHover && !drag && now > pausedUntil && !document.hidden) {
        carry += (SPEED * dt) / 1000;
        const step = Math.floor(carry);
        if (step > 0) {
          carry -= step;
          el.scrollLeft += step;
          wrap();
        }
      }
      frame = requestAnimationFrame(tick);
    };

    const onDown = (event: PointerEvent): void => {
      pause();
      if (event.pointerType !== 'mouse') return;
      drag = { x: event.clientX, left: el.scrollLeft };
      dragged = false;
      el.style.cursor = 'grabbing';
    };
    const onMove = (event: PointerEvent): void => {
      if (!drag) return;
      if (!dragged && Math.abs(event.clientX - drag.x) > 5) {
        dragged = true;
        el.setPointerCapture(event.pointerId);
      }
      el.scrollLeft = drag.left - (event.clientX - drag.x);
    };
    const onUp = (): void => {
      if (!drag) return;
      drag = null;
      el.style.cursor = '';
      pause();
    };
    // Si fue un arrastre, no abre el enlace que quedó bajo el cursor.
    const onClick = (event: MouseEvent): void => {
      if (!dragged) return;
      dragged = false;
      event.preventDefault();
      event.stopPropagation();
    };
    // El scroll vertical sigue de largo hacia la página (Lenis); solo el gesto
    // horizontal del trackpad mueve el carrusel.
    const onWheel = (event: WheelEvent): void => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.stopPropagation();
      pause();
    };
    const onScroll = (): void => {
      if (drag || performance.now() < pausedUntil) wrap();
    };
    const onEnter = (): void => {
      isHover = true;
    };
    const onLeave = (): void => {
      isHover = false;
      onUp();
    };

    el.scrollLeft = 1;
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('click', onClick, true);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('touchstart', pause, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: true });
    el.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('click', onClick, true);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('touchstart', pause);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
    };
  });

  return ref;
}
