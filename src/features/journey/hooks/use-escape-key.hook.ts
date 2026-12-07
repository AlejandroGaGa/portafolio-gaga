'use client';

import { useEffect, useEffectEvent } from 'react';

/**
 * Ejecuta una acción al presionar Escape mientras `active` sea verdadero.
 *
 * @param active - Si el atajo está activo (por ejemplo, con el menú abierto).
 * @param onEscape - Acción a ejecutar.
 */
export function useEscapeKey(active: boolean, onEscape: () => void): void {
  const handle = useEffectEvent(onEscape);

  useEffect(() => {
    if (!active) return undefined;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') handle();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [active]);
}
