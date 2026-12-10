import { isWorkChapter } from '@/shared/utils/is-work-chapter';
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
  const work = chapters.filter(isWorkChapter);
  const chapter = chapters[index];
  const number =
    chapter && isWorkChapter(chapter)
      ? chapters.slice(0, index + 1).filter(isWorkChapter).length
      : 0;
  return { number, total: work.length };
}
