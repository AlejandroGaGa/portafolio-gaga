'use client';

import {
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

/**
 * Estado de una sección fija cuyo scroll vertical desplaza una pista horizontal.
 */
export interface HorizontalPinState {
  readonly sectionRef: RefObject<HTMLElement | null>;
  readonly trackRef: RefObject<HTMLOListElement | null>;
  /** Desplazamiento horizontal de la pista, en píxeles. */
  readonly x: MotionValue<number>;
  /** Alto total de la sección: una pantalla más el recorrido horizontal. */
  readonly height: number;
  /** Índice del elemento centrado, o `-1` si la sección no está en pantalla. */
  readonly activeIndex: number;
  /** Desplaza la página hasta dejar centrado el elemento indicado. */
  readonly scrollToIndex: (index: number) => void;
}

/**
 * Convierte el scroll vertical en desplazamiento horizontal mientras la sección está fija.
 *
 * @param count - Número de elementos de la pista.
 * @param scrollToY - Desplaza la página a una posición vertical (respeta el scroll suave).
 */
export function useHorizontalPin(
  count: number,
  scrollToY: (top: number) => void,
): HorizontalPinState {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLOListElement | null>(null);
  const [distance, setDistance] = useState(0);
  const [progressIndex, setProgressIndex] = useState(0);
  const isInView = useInView(sectionRef, { margin: '-50% 0px -50% 0px' });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const measure = (): void => {
      // `scrollWidth` ignora el final de una pista flex; se mide el último elemento.
      const last = track.lastElementChild;
      const end = last instanceof HTMLElement ? last.offsetLeft + last.offsetWidth : 0;
      setDistance(Math.max(0, end - window.innerWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    setProgressIndex(Math.min(count - 1, Math.round(progress * (count - 1))));
  });

  const scrollToIndex = useCallback(
    (index: number) => {
      const section = sectionRef.current;
      if (!section || count < 2) return;
      const travel = section.offsetHeight - window.innerHeight;
      const top = section.offsetTop + (travel * index) / (count - 1);
      scrollToY(top);
    },
    [count, scrollToY],
  );

  return {
    sectionRef,
    trackRef,
    x,
    height: distance,
    activeIndex: isInView ? progressIndex : -1,
    scrollToIndex,
  };
}
