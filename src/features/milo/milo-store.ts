'use client';

import { useSyncExternalStore } from 'react';

/** Dónde vive Milo: paseando por la página o escondido en la barra de navegación. */
export type MiloHome = 'roaming' | 'nav';

interface MiloState {
  readonly isOpen: boolean;
  readonly home: MiloHome;
  /** Milo se está despidiendo antes de esconderse. */
  readonly isLeaving: boolean;
  /** Muestra el aviso "estoy aquí adentro" junto a la barra. */
  readonly showNavHint: boolean;
  /** La pantalla de bienvenida ya terminó. */
  readonly isSplashDone: boolean;
  /** Música de fondo: sin ofrecer, ofrecida, sonando o en pausa. */
  readonly music: 'idle' | 'offered' | 'playing' | 'paused' | 'declined';
}

const INITIAL: MiloState = {
  isOpen: false,
  home: 'roaming',
  isLeaving: false,
  showNavHint: false,
  isSplashDone: false,
  music: 'idle',
};

let state = INITIAL;
const listeners = new Set<() => void>();

function set(patch: Partial<MiloState>): void {
  state = { ...state, ...patch };
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Estado compartido de Milo entre la mascota flotante y su botón en la barra. */
export function useMiloState(): MiloState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL,
  );
}

let audio: HTMLAudioElement | null = null;

/** Acciones de Milo. */
export const miloActions = {
  open: (): void => {
    set({ isOpen: true, isLeaving: false, showNavHint: false });
  },
  /** Cerrar el chat u ocultarlo: Milo se despide y se esconde en la barra. */
  leave: (): void => {
    if (state.home === 'nav' && !state.isOpen) return;
    set({ isOpen: false, isLeaving: true });
  },
  arriveAtNav: (): void => {
    set({ isLeaving: false, home: 'nav', showNavHint: true });
  },
  finishSplash: (): void => {
    set({ isSplashDone: true });
  },
  /** Registra el reproductor de la canción y sincroniza su estado. */
  registerAudio: (element: HTMLAudioElement | null): void => {
    audio = element;
  },
  offerMusic: (): void => {
    if (state.music === 'idle') set({ music: 'offered' });
  },
  declineMusic: (): void => {
    set({ music: 'declined' });
  },
  /** Debe llamarse desde un clic: los navegadores solo permiten audio tras interactuar. */
  toggleMusic: (): void => {
    if (!audio) return;
    if (audio.paused) void audio.play().catch(() => undefined);
    else audio.pause();
  },
  syncMusic: (isPlaying: boolean): void => {
    set({ music: isPlaying ? 'playing' : 'paused' });
  },
  hideNavHint: (): void => {
    set({ showNavHint: false });
  },
};
