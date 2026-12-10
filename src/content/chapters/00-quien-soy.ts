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
  brand: { color: '#b45309', monogram: 'AG', logoSrc: '/images/profile-avatar.jpg' },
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
      'Antes de hablar de trabajo, quiero que sepas con quién vas a trabajar: lo que me importa y lo que hago fuera de la oficina.',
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
      "Before we talk about work, I want you to know who you'd be working with: what matters to me and what I do outside the office.",
    story: ABOUT.en.intro,
    personal: ABOUT.en,
  },
};
