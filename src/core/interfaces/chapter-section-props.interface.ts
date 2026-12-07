import type { Chapter } from '@/core/interfaces/chapter.interface';

/**
 * Props comunes de todo componente que pinta una sección de capítulo.
 */
export interface ChapterSectionProps {
  readonly chapter: Chapter;
}
