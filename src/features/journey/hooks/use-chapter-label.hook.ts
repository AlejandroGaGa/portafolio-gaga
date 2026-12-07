'use client';

import { useTranslations } from 'next-intl';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { chapterNumbering } from '@/shared/utils/chapter-numbering';

/**
 * Devuelve el texto visible de número de capítulo ("Capítulo 0", "Capítulo 2 de 5").
 *
 * @param chapters - Todos los capítulos, en orden.
 */
export function useChapterLabel(chapters: readonly Chapter[]): (index: number) => string {
  const t = useTranslations('common');
  return (index: number) => {
    const { number, total } = chapterNumbering(chapters, index);
    return number < 1 ? t('chapterZero') : t('chapterOf', { index: number, total });
  };
}
