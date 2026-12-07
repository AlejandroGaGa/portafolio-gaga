'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';

/** Segmento de las URLs de capítulo (`/journey/[slug]`). */
const JOURNEY_SEGMENT = '/journey/';

/**
 * Estado y acciones de la vista de detalle de un capítulo.
 */
export interface ChapterDetailState {
  /** Índice del capítulo abierto, o `-1` si no hay ninguno. */
  readonly index: number;
  readonly open: (slug: string) => void;
  readonly close: () => void;
}

/**
 * Obtiene el slug de la URL actual si apunta a un capítulo.
 *
 * @param journeyPath - Prefijo completo, con idioma (`/en/journey/`).
 */
function readSlugFromLocation(journeyPath: string): string | undefined {
  const { pathname } = window.location;
  return pathname.startsWith(journeyPath) ? pathname.slice(journeyPath.length) : undefined;
}

/**
 * Abre y cierra el detalle de capítulo sincronizándolo con la URL.
 *
 * @remarks
 * Al abrir, la URL cambia a `/journey/[slug]` para poder compartir el enlace; los botones
 * atrás/adelante del navegador abren o cierran el detalle.
 *
 * @param chapters - Capítulos disponibles.
 * @param setLocked - Bloquea el scroll de la página mientras el detalle está abierto.
 * @param basePath - Prefijo del idioma actual (`''` en español, `'/en'` en inglés).
 */
export function useChapterDetail(
  chapters: readonly Chapter[],
  setLocked: (locked: boolean) => void,
  basePath: string,
): ChapterDetailState {
  const journeyPath = `${basePath}${JOURNEY_SEGMENT}`;
  const [slug, setSlug] = useState<string | undefined>(undefined);
  const index = chapters.findIndex((chapter) => chapter.slug === slug);

  const open = useCallback(
    (next: string) => {
      setSlug(next);
      const target = `${journeyPath}${next}`;
      if (window.location.pathname !== target) window.history.pushState(null, '', target);
    },
    [journeyPath],
  );

  const close = useCallback(() => {
    setSlug(undefined);
    if (readSlugFromLocation(journeyPath) !== undefined) {
      window.history.pushState(null, '', basePath === '' ? '/' : basePath);
    }
  }, [journeyPath, basePath]);

  useEffect(() => {
    const onPopState = (): void => {
      setSlug(readSlugFromLocation(journeyPath));
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, [journeyPath]);

  useEffect(() => {
    setLocked(index >= 0);
  }, [index, setLocked]);

  return { index, open, close };
}
