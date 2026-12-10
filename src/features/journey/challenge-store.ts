'use client';

import { useSyncExternalStore } from 'react';

let openSlug: string | null = null;
const listeners = new Set<() => void>();

function notify(): void {
  for (const listener of listeners) listener();
}

/** Capítulo cuyo "reto más fuerte" está abierto, o `null`. */
export function useOpenChallenge(): string | null {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => openSlug,
    () => null,
  );
}

export const challengeActions = {
  open: (slug: string): void => {
    openSlug = slug;
    notify();
  },
  close: (): void => {
    openSlug = null;
    notify();
  },
};
