'use client';

import { useEffect, useEffectEvent, useRef, type RefObject } from 'react';

/**
 * Gestiona el foco y el teclado de una vista de detalle a pantalla completa.
 *
 * @remarks
 * Al abrir, enfoca el botón de regreso; Escape cierra; al cerrar, devuelve el foco al
 * elemento que lo tenía antes.
 *
 * @param isOpen - Si la vista de detalle está abierta.
 * @param onClose - Acción de cierre.
 * @returns Referencia para el botón que recibe el foco inicial.
 */
export function useDetailFocus(
  isOpen: boolean,
  onClose: () => void,
): RefObject<HTMLButtonElement | null> {
  const initialFocusRef = useRef<HTMLButtonElement | null>(null);
  const handleClose = useEffectEvent(onClose);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.activeElement;
    initialFocusRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return initialFocusRef;
}
