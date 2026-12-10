import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Localized } from '@/core/types/localized.type';
import { QUIEN_SOY_CHAPTER } from '@/content/chapters/00-quien-soy';
import { IA_CHAPTER } from '@/content/chapters/00b-ia';
import { NIKU_CHAPTER } from '@/content/chapters/01-niku';
import { ORBE_CHAPTER } from '@/content/chapters/02-orbe';
import { B_LIFE_CLOUD_CHAPTER } from '@/content/chapters/03-b-life-cloud';
import { ALTEN_CHAPTER } from '@/content/chapters/04-alten';
import { B_LIFE_CHAPTER } from '@/content/chapters/05-b-life';
import { RETO_CHAPTER } from '@/content/chapters/06-reto';

/**
 * Capítulos del recorrido en orden cronológico, en todos los idiomas.
 */
export const CHAPTERS: readonly Localized<Chapter>[] = [
  QUIEN_SOY_CHAPTER,
  IA_CHAPTER,
  NIKU_CHAPTER,
  ORBE_CHAPTER,
  B_LIFE_CLOUD_CHAPTER,
  ALTEN_CHAPTER,
  B_LIFE_CHAPTER,
  RETO_CHAPTER,
];
