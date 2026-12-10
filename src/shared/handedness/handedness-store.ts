'use client';

import { useSyncExternalStore } from 'react';

/** Mano con la que el visitante usa el celular. */
export type Hand = 'left' | 'right';

const STORAGE_KEY = 'hand';
const listeners = new Set<() => void>();

function read(): Hand | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'left' || value === 'right' ? value : null;
  } catch {
    return null;
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Mano elegida (`null` si aún no responde; siempre `null` en el servidor). */
export function useHand(): Hand | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

/**
 * Guarda la mano y la aplica a `<html data-hand>`, que activa la variante `lefty:` de CSS.
 */
export function setHand(hand: Hand): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, hand);
  } catch {
    // Sin almacenamiento: se aplica solo en esta visita.
  }
  document.documentElement.dataset.hand = hand;
  for (const listener of listeners) listener();
}
