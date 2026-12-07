'use client';

import { useEffect } from 'react';

/** Origen del reproductor oficial de TikTok. */
const TIKTOK_ORIGIN = 'https://www.tiktok.com';

/** Atributo que marca los reproductores de TikTok incrustados. */
export const TIKTOK_PLAYER_ATTRIBUTE = 'data-tiktok-player';

/** Estado "reproduciendo" que reporta el reproductor de TikTok. */
const TIKTOK_PLAYING = 1;

/** Porción mínima visible para seguir reproduciendo. */
const MIN_VISIBLE_RATIO = 0.25;

const MEDIA_SELECTOR = `video, audio, iframe[${TIKTOK_PLAYER_ATTRIBUTE}]`;

function pause(element: Element): void {
  if (element instanceof HTMLMediaElement) {
    if (!element.paused) element.pause();
    return;
  }
  if (element instanceof HTMLIFrameElement) {
    element.contentWindow?.postMessage({ 'x-tiktok-player': true, type: 'pause' }, TIKTOK_ORIGIN);
  }
}

function pauseAllExcept(current: Element | null): void {
  for (const element of document.querySelectorAll(MEDIA_SELECTOR)) {
    if (element !== current) pause(element);
  }
}

interface TiktokMessage {
  readonly 'x-tiktok-player'?: boolean;
  readonly type?: string;
  readonly value?: number;
}

function readTiktokMessage(data: unknown): TiktokMessage | null {
  try {
    const parsed: unknown = typeof data === 'string' ? JSON.parse(data) : data;
    return typeof parsed === 'object' && parsed !== null ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Solo un video suena a la vez: al reproducir uno se pausan los demás (incluidos los de
 * TikTok), y cualquier video que sale de pantalla se pausa.
 */
export function useExclusiveMedia(): void {
  useEffect(() => {
    const onPlay = (event: Event): void => {
      pauseAllExcept(event.target instanceof Element ? event.target : null);
    };

    const onMessage = (event: MessageEvent): void => {
      if (event.origin !== TIKTOK_ORIGIN) return;
      const message = readTiktokMessage(event.data);
      if (message?.type !== 'onStateChange' || message.value !== TIKTOK_PLAYING) return;
      const frames = document.querySelectorAll<HTMLIFrameElement>(
        `iframe[${TIKTOK_PLAYER_ATTRIBUTE}]`,
      );
      const source = [...frames].find((frame) => frame.contentWindow === event.source) ?? null;
      pauseAllExcept(source);
    };

    const visibility = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio < MIN_VISIBLE_RATIO) pause(entry.target);
        }
      },
      { threshold: [0, MIN_VISIBLE_RATIO] },
    );
    const observeAll = (): void => {
      for (const element of document.querySelectorAll(MEDIA_SELECTOR)) visibility.observe(element);
    };
    const mutations = new MutationObserver(observeAll);
    observeAll();
    mutations.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('play', onPlay, true);
    window.addEventListener('message', onMessage);
    return () => {
      document.removeEventListener('play', onPlay, true);
      window.removeEventListener('message', onMessage);
      visibility.disconnect();
      mutations.disconnect();
    };
  }, []);
}
