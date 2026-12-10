'use client';

import { useEffect, useState } from 'react';

/** Rango (ms) de espera antes de la primera aparición. */
const FIRST_DELAY: readonly [number, number] = [6000, 14000];
/** Rango (ms) entre apariciones. */
const NEXT_DELAY: readonly [number, number] = [35000, 70000];
/** Tiempo (ms) que Milo se queda asomado. */
const PEEK_DURATION = 6500;

export type MiloSide = 'left' | 'right';

/** Una aparición de Milo: lado y saludo elegidos al azar. */
export interface MiloPeek {
  readonly id: number;
  readonly side: MiloSide;
  readonly greeting: number;
}

function between([min, max]: readonly [number, number]): number {
  return min + Math.random() * (max - min);
}

/**
 * Programa apariciones aleatorias de Milo mientras el chat está cerrado.
 *
 * @param enabled - Falso con el chat abierto o si el visitante lo ocultó.
 * @param greetings - Cantidad de saludos disponibles.
 */
export function useMiloSchedule(enabled: boolean, greetings: number): MiloPeek | null {
  const [peek, setPeek] = useState<MiloPeek | null>(null);

  useEffect(() => {
    if (!enabled) return undefined;
    let timer = 0;
    let count = 0;
    const show = (): void => {
      count += 1;
      setPeek({
        id: count,
        side: Math.random() < 0.5 ? 'left' : 'right',
        greeting: Math.floor(Math.random() * greetings),
      });
      startY = window.scrollY;
      isShowing = true;
      timer = window.setTimeout(hide, PEEK_DURATION);
    };
    const hide = (): void => {
      isShowing = false;
      setPeek(null);
      timer = window.setTimeout(show, between(NEXT_DELAY));
    };
    // Si la persona está leyendo (hace scroll), Milo se esconde para no tapar el contenido.
    let startY = 0;
    let isShowing = false;
    const onScroll = (): void => {
      if (isShowing && Math.abs(window.scrollY - startY) > 80) {
        window.clearTimeout(timer);
        isShowing = false;
        hide();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    timer = window.setTimeout(show, between(FIRST_DELAY));
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
      setPeek(null);
    };
  }, [enabled, greetings]);

  return peek;
}
