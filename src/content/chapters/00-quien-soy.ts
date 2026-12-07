import { ABOUT } from '@/content/about';
import { CareerStage } from '@/core/enums/career-stage.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Localized } from '@/core/types/localized.type';

/** Datos que no cambian con el idioma. */
const BASE = {
  slug: 'quien-soy',
  stage: CareerStage.CODE,
  // Antes del primer empleo: lo ordena al inicio de la cronología.
  period: { start: { year: 1999, month: 1 }, end: null },
  brand: { color: '#b45309', monogram: 'AG', logoSrc: '/images/gallery/photo-8.jpg' },
  scope: { people: 0, systems: [] },
  highlights: [],
  stack: [],
  achievements: [],
  legacy: { title: '', description: '' },
} as const;

/**
 * Capítulo 0, "Más allá del código": quién soy antes de hablar de trabajo.
 *
 * @remarks
 * El contenido vive en `content/about.ts`; este archivo solo lo ubica en la cronología.
 */
export const QUIEN_SOY_CHAPTER: Localized<Chapter> = {
  es: {
    ...BASE,
    company: 'Más allá del código',
    role: 'Quién soy fuera del trabajo',
    periodLabel: 'Antes de todo',
    context: 'Valores y pasatiempos: la persona detrás del currículum.',
    impact:
      'Antes de hablar de trabajo, también es importante hablar de valores y pasatiempos. Así sabrás con quién vas a trabajar.',
    story: ABOUT.es.intro,
    personal: ABOUT.es,
  },
  en: {
    ...BASE,
    company: 'Beyond the code',
    role: 'Who I am outside work',
    periodLabel: 'Before it all',
    context: 'Values and hobbies: the person behind the résumé.',
    impact:
      "Before talking about work, it's just as important to talk about values and hobbies. That way you'll know who you'll be working with.",
    story: ABOUT.en.intro,
    personal: ABOUT.en,
  },
};
