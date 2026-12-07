'use client';

import { useState } from 'react';

/**
 * Dirección del último cambio de índice: `1` hacia adelante, `-1` hacia atrás y `0` si aún
 * no ha cambiado desde que se montó el componente.
 *
 * @param index - Índice actual.
 */
export function useSlideDirection(index: number): -1 | 0 | 1 {
  const [previous, setPrevious] = useState(index);
  const [direction, setDirection] = useState<-1 | 0 | 1>(0);

  if (index !== previous) {
    setDirection(index > previous ? 1 : -1);
    setPrevious(index);
  }

  return direction;
}
