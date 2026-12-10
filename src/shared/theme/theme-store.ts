'use client';

import { useSyncExternalStore } from 'react';

/** Tema visual del portafolio (no depende del tema del sistema). */
export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
/** Color de la barra del navegador en móvil para cada tema. */
const THEME_COLOR: Record<Theme, string> = { light: '#fbf9f6', dark: '#12100e' };
const listeners = new Set<() => void>();

function read(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Tema actual; en el servidor siempre claro. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => 'light');
}

/** Aplica y recuerda el tema; también ajusta el color de la barra del navegador. */
export function setTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Sin almacenamiento: se aplica solo en esta visita.
  }
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  for (const listener of listeners) listener();
}
