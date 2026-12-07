'use client';

import { useEffect, useState } from 'react';

/**
 * Indica si el elemento con ese `id` sigue visible bajo el encabezado fijo.
 *
 * @param id - Identificador del elemento observado.
 * @param topOffset - Alto en píxeles que tapa el encabezado.
 * @returns `true` mientras alguna parte del elemento sea visible.
 */
export function useElementVisibility(id: string, topOffset: number): boolean {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const element = document.getElementById(id);
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) setIsVisible(entry.isIntersecting);
      },
      { rootMargin: `-${String(topOffset)}px 0px 0px 0px` },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [id, topOffset]);

  return isVisible;
}
