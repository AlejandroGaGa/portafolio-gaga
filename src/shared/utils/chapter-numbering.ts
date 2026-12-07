import type { Chapter } from '@/core/interfaces/chapter.interface';

/**
 * Número visible de un capítulo y total de capítulos laborales.
 *
 * @remarks
 * Los capítulos personales (al inicio) se numeran desde 0 y no cuentan en el total:
 * "Capítulo 0", "Capítulo 1 de 5"...
 */
export function chapterNumbering(
  chapters: readonly Chapter[],
  index: number,
): { readonly number: number; readonly total: number } {
  const personal = chapters.filter((chapter) => chapter.personal !== undefined).length;
  return { number: index - personal + 1, total: chapters.length - personal };
}
