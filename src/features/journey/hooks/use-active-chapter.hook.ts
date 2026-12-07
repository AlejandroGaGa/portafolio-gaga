'use client';

import { useEffect, useState } from 'react';

/** Atributo que marca cada capítulo observable con su índice. */
export const CHAPTER_INDEX_ATTRIBUTE = 'data-chapter-index';

/**
 * Detecta qué capítulo ocupa el centro de la pantalla.
 *
 * @param chapterCount - Número de capítulos renderizados.
 * @returns Índice del capítulo activo, o `-1` si ninguno está en el centro.
 */
export function useActiveChapter(chapterCount: number): number {
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(`[${CHAPTER_INDEX_ATTRIBUTE}]`);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.getAttribute(CHAPTER_INDEX_ATTRIBUTE)));
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    const outside = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting === true) setActiveIndex(-1);
    });

    elements.forEach((element) => {
      observer.observe(element);
    });
    const hero = document.getElementById('top');
    if (hero) outside.observe(hero);

    return () => {
      observer.disconnect();
      outside.disconnect();
    };
  }, [chapterCount]);

  return activeIndex;
}
