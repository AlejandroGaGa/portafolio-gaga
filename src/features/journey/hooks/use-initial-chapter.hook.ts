'use client';

import { useEffect, useEffectEvent } from 'react';

/**
 * Muestra el capítulo indicado al abrir un deep link (`/journey/[slug]`).
 *
 * @param slug - Capítulo inicial; si es `undefined` no hace nada.
 * @param reveal - Acción que lo muestra (abrir el detalle o desplazarse hasta él).
 */
export function useInitialChapter(slug: string | undefined, reveal: (slug: string) => void): void {
  const onReveal = useEffectEvent(reveal);

  useEffect(() => {
    if (slug === undefined) return undefined;
    const frame = requestAnimationFrame(() => {
      onReveal(slug);
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [slug]);
}
