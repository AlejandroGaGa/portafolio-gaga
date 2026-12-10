import type { Chapter } from '@/core/interfaces/chapter.interface';

/** Verdadero para capítulos de una empresa (no los personales ni el de IA). */
export function isWorkChapter(chapter: Chapter): boolean {
  return chapter.personal === undefined && chapter.aiStory === undefined && !chapter.game;
}
