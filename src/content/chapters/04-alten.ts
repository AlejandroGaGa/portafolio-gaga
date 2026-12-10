import { CareerStage } from '@/core/enums/career-stage.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Localized } from '@/core/types/localized.type';

/** Datos que no cambian con el idioma. */
const BASE = {
  slug: 'alten',
  company: 'Alten México',
  stage: CareerStage.PRODUCT,
  period: { start: { year: 2025, month: 3 }, end: { year: 2025, month: 7 } },
  brand: { color: '#e30713', monogram: 'AL', logoSrc: '/images/logos/alten.png' },
  client: { name: 'Volkswagen', logoSrc: '/images/logos/volkswagen.png' },
} as const;

/**
 * Capítulo 04: Alten México, en español e inglés.
 *
 * @remarks
 * Color de marca tomado del logo de la empresa.
 */
export const ALTEN_CHAPTER: Localized<Chapter> = {
  es: {
    ...BASE,
    tag: 'Proyecto de consultoría',
    challenge: {
      title: 'Decidir arquitectura en un proyecto global de Volkswagen',
      situation:
        'Volkswagen migraba su frontend monolítico a microfrontends con un checkout compartido.',
      obstacle:
        'Cada decisión impactaba a varios equipos, y había que sostener el soporte mientras se migraba.',
      actions: [
        'Participé en las decisiones de arquitectura e infraestructura junto a otros seniors.',
        'Mantuve endpoints cacheables para reducir solicitudes.',
        'Resolví casos de soporte y convertí lo que encontraba en mejoras de código.',
      ],
      result: 'Más de 30 casos de soporte resueltos y un checkout compartido más sólido.',
      lesson: 'Subí mi nivel para documentar y argumentar decisiones técnicas.',
    },
    role: 'Desarrollador fullstack Sr',
    context:
      'Consultoría de ingeniería; proyecto para Volkswagen: migración a microfrontends con un checkout compartido.',
    impact:
      'Participé en las decisiones de arquitectura del checkout de Volkswagen y resolví más de 30 casos de soporte.',
    story:
      'En Alten trabajé para Volkswagen en un proyecto de escala global: la migración de un frontend monolítico a microfrontends con un checkout compartido. Elevé mi nivel de ingeniería, de documentación y de toma de decisiones técnicas junto a otros seniors. Confirmé que mi mayor aporte está en construir producto y liderar decisiones, así que regresé a B Life para hacerlo con mayor alcance.',
    scope: {
      people: 0,
      systems: ['Checkout compartido', 'Microfrontends', 'Endpoints con caché'],
    },
    highlights: [
      'Tomé decisiones técnicas, de arquitectura e infraestructura junto a otros seniors.',
      'Participé en la migración de un frontend monolítico a microfrontends con checkout compartido.',
      'Atendí soporte de clientes del sistema e incorporé mejoras de código a la plataforma.',
      'Mantuve endpoints cacheables para reducir solicitudes.',
      'Ayudé a definir un proceso de programación claro para el equipo.',
      'Documenté procesos de negocio y decisiones técnicas.',
    ],
    stack: [
      'Microfrontends',
      'Checkout compartido',
      'Caché de endpoints',
      'Arquitectura',
      'Documentación técnica',
    ],
    achievements: [
      {
        metric: '+30',
        description: 'casos de soporte resueltos, con mejoras de código a la plataforma.',
      },
      {
        description:
          'Participé en las decisiones de arquitectura e infraestructura junto a otros seniors.',
      },
    ],
    legacy: {
      title: 'Decisiones documentadas',
      description:
        'Dejé por escrito procesos de negocio y decisiones técnicas, y una propuesta de infraestructura para depender menos de eventos.',
    },
  },
  en: {
    ...BASE,
    tag: 'Consulting project',
    challenge: {
      title: 'Making architecture calls on a global Volkswagen project',
      situation:
        'Volkswagen was migrating its monolithic frontend to microfrontends with a shared checkout.',
      obstacle:
        'Every decision affected several teams, and support had to keep running during the migration.',
      actions: [
        'I took part in architecture and infrastructure decisions with other seniors.',
        'I kept endpoints cacheable to reduce requests.',
        'I solved support cases and turned what I found into code improvements.',
      ],
      result: 'More than 30 support cases solved and a sturdier shared checkout.',
      lesson: 'I raised my bar for documenting and defending technical decisions.',
    },
    role: 'Senior full-stack developer',
    context:
      'An engineering consultancy; project for Volkswagen: migrating to microfrontends with a shared checkout.',
    impact:
      'I took part in architecture decisions for the Volkswagen checkout and resolved 30+ support cases.',
    story:
      'At Alten I worked for Volkswagen on a global-scale project: migrating a monolithic frontend to microfrontends with a shared checkout. I raised my level in engineering, documentation and technical decision-making alongside other seniors. I confirmed that my biggest contribution is building product and leading decisions, so I returned to B Life to do it with a broader scope.',
    scope: {
      people: 0,
      systems: ['Shared checkout', 'Microfrontends', 'Cached endpoints'],
    },
    highlights: [
      'I made technical, architecture and infrastructure decisions alongside other seniors.',
      'I took part in migrating a monolithic frontend to microfrontends with a shared checkout.',
      'I handled customer support on the system and added code improvements to the platform.',
      'I maintained cacheable endpoints to reduce requests.',
      'I helped define a clear development process for the team.',
      'I documented business processes and technical decisions.',
    ],
    stack: [
      'Microfrontends',
      'Shared checkout',
      'Endpoint caching',
      'Architecture',
      'Technical docs',
    ],
    achievements: [
      {
        metric: '30+',
        description: 'support cases resolved, including code improvements to the platform.',
      },
      {
        description:
          'Took part in architecture and infrastructure decisions alongside other seniors.',
      },
    ],
    legacy: {
      title: 'Documented decisions',
      description:
        'I left business processes and technical decisions in writing, plus an infrastructure proposal to rely less on events.',
    },
  },
};
