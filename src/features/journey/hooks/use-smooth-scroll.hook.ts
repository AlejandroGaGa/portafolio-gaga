'use client';

import Lenis from 'lenis';
import { useCallback, useEffect, useRef } from 'react';

/** Diferencia tolerada entre la posición final y el destino. */
const MAX_DRIFT_PX = 4;
/** Reintentos de corrección del destino tras cambios de altura del contenido. */
const MAX_ATTEMPTS = 3;

/**
 * Controles del scroll de la página.
 */
export interface SmoothScrollControls {
  /** Desplaza la vista hasta el elemento con ese `id`. */
  readonly scrollTo: (id: string) => void;
  /** Desplaza la vista hasta una posición vertical absoluta, en píxeles. */
  readonly scrollToY: (top: number) => void;
  /** Bloquea o libera el scroll de la página (por ejemplo, con un diálogo abierto). */
  readonly setLocked: (locked: boolean) => void;
}

/**
 * Activa el scroll suave con Lenis, salvo que el usuario prefiera movimiento reducido.
 *
 * @returns Controles para desplazar y bloquear el scroll.
 */
export function useSmoothScroll(): SmoothScrollControls {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    const lenis = lenisRef.current;
    if (!lenis) {
      target.scrollIntoView({ block: 'start' });
      return;
    }

    // Si el contenido cambia de alto durante el recorrido (imágenes, fuentes), se corrige el
    // destino al terminar.
    // El espacio bajo el encabezado fijo lo define el `scroll-margin-top` de cada sección.
    const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const go = (attempt: number): void => {
      lenis.scrollTo(target, {
        onComplete: () => {
          const drift = Math.abs(target.getBoundingClientRect().top - margin);
          if (drift > MAX_DRIFT_PX && attempt < MAX_ATTEMPTS) go(attempt + 1);
        },
      });
    };
    go(1);
  }, []);

  const scrollToY = useCallback((top: number) => {
    if (lenisRef.current) lenisRef.current.scrollTo(top);
    else window.scrollTo({ top });
  }, []);

  const setLocked = useCallback((locked: boolean) => {
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    if (locked) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, []);

  return { scrollTo, scrollToY, setLocked };
}
