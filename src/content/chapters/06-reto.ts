import { CareerStage } from '@/core/enums/career-stage.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Localized } from '@/core/types/localized.type';

/** Datos que no cambian con el idioma. */
const BASE = {
  slug: 'reto',
  stage: CareerStage.ORGANIZATION,
  // Al final de la cronología: es el cierre interactivo del recorrido.
  period: { start: { year: 2099, month: 1 }, end: null },
  brand: { color: '#141210', monogram: 'GO', effect: 'game' },
  game: true,
  scope: { people: 0, systems: [] },
  highlights: [],
  stack: ['Cloudflare', 'CloudFront', 'AWS WAF', 'Lambda', 'ECS', 'Redis', 'SQS', 'Kafka'],
  achievements: [],
  legacy: { title: '', description: '' },
} as const;

/**
 * Capítulo interactivo: el reto "Sobrevive al Black Friday" para devs.
 */
export const RETO_CHAPTER: Localized<Chapter> = {
  es: {
    ...BASE,
    company: 'Reto: sobrevive al Black Friday',
    role: 'Arma la infraestructura y gasta lo menos posible',
    periodLabel: 'Reto para devs',
    context: 'Un e-commerce, 20 mil peticiones por segundo y USD 5,000 al mes.',
    impact:
      'Tu turno: arma la infraestructura, despliégala y compite por gastar menos que la última persona.',
    story:
      'Arrastra cada servicio a su capa (o tócala en el celular), escribe tu nombre y despliega.',
  },
  en: {
    ...BASE,
    company: 'Challenge: survive Black Friday',
    role: 'Build the infrastructure and spend as little as possible',
    periodLabel: 'A challenge for devs',
    context: 'An e-commerce site, 20K requests per second and USD 5,000 a month.',
    impact:
      'Your turn: build the infrastructure, deploy it and try to spend less than the last person.',
    story: 'Drag each service to its layer (or tap it on mobile), type your name and deploy.',
  },
};
