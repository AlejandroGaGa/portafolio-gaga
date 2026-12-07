import { CareerStage } from '@/core/enums/career-stage.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Localized } from '@/core/types/localized.type';

/** Datos que no cambian con el idioma. */
const BASE = {
  slug: 'niku',
  company: 'Niku Tecnología',
  stage: CareerStage.CODE,
  period: { start: { year: 2021, month: 2 }, end: { year: 2024, month: 11 } },
  brand: { color: '#e85b13', monogram: 'NK', logoSrc: '/images/logos/niku.jpg' },
} as const;

/**
 * Capítulo 01: Niku Tecnología, en español e inglés.
 *
 * @remarks
 * Color de marca tomado del logo de la empresa.
 */
export const NIKU_CHAPTER: Localized<Chapter> = {
  es: {
    ...BASE,
    role: 'Desarrollador jr',
    context:
      'Startup de movilidad en Puebla que construía desde cero una app de delivery y taxis, con un equipo de 8 desarrolladores.',
    impact:
      'Diseñé y construí la plataforma completa: app móvil, pagos, CMS e infraestructura en AWS.',
    story:
      'Me uní a Niku en 2021 para construir desde cero una plataforma de delivery y taxis. Tuve libertad para proponer la arquitectura y asumí la responsabilidad de móvil, backend, pagos e infraestructura. Cuando la empresa decidió pausar el producto, acompañé el cierre del proyecto durante 2024 en paralelo con mis siguientes retos; por eso las fechas se cruzan con Orbe y B Life.',
    scope: {
      people: 0,
      systems: ['App móvil de delivery y taxis', 'CMS de operación', 'Infraestructura en AWS'],
    },
    highlights: [
      'Diseñé y desarrollé la arquitectura de la app móvil de delivery y taxis.',
      'Configuré la infraestructura y los servicios web en AWS.',
      'Construí un CMS para gestionar producto, clientes, repartidores y dispersión de dinero.',
      'Integré pasarelas de pago y las validé hasta producción.',
      'Creé un dashboard financiero de ingresos, comisiones y dispersiones.',
      'Implementé notificaciones push para repartidores.',
    ],
    stack: [
      'React',
      'React Native',
      'Apollo',
      'GraphQL',
      'Express',
      'Hasura',
      'AWS EC2',
      'DynamoDB',
      'Route 53',
      'Load Balancer',
      'ACM',
      'Google Play Console',
      'AppHive',
    ],
    achievements: [
      {
        description:
          'Construí desde cero la app de delivery y taxis: arquitectura móvil, API GraphQL e infraestructura en AWS.',
      },
      { description: 'Integré pasarelas de pago y las llevé validadas hasta producción.' },
      { description: 'Implementé notificaciones push en tiempo real para repartidores.' },
    ],
    legacy: {
      title: 'Módulo financiero',
      description:
        'Concentré en un solo tablero los ingresos, las comisiones y la dispersión de dinero de la plataforma.',
    },
  },
  en: {
    ...BASE,
    role: 'Junior developer',
    context:
      'A mobility startup in Puebla building a delivery and ride-hailing app from scratch, with a team of 8 developers.',
    impact:
      'I designed and built the entire platform: mobile app, payments, CMS and AWS infrastructure.',
    story:
      'I joined Niku in 2021 to build a delivery and ride-hailing platform from scratch. I had the freedom to propose the architecture and took ownership of mobile, backend, payments and infrastructure. When the company decided to pause the product, I supported the project wrap-up during 2024 alongside my next challenges, which is why the dates overlap with Orbe and B Life.',
    scope: {
      people: 0,
      systems: ['Delivery and ride-hailing mobile app', 'Operations CMS', 'AWS infrastructure'],
    },
    highlights: [
      'I designed and built the architecture of the delivery and ride-hailing mobile app.',
      'I set up the infrastructure and web services on AWS.',
      'I built a CMS to manage products, customers, drivers and payouts.',
      'I integrated payment gateways and validated them all the way to production.',
      'I created a finance dashboard for revenue, commissions and payouts.',
      'I implemented push notifications for delivery drivers.',
    ],
    stack: [
      'React',
      'React Native',
      'Apollo',
      'GraphQL',
      'Express',
      'Hasura',
      'AWS EC2',
      'DynamoDB',
      'Route 53',
      'Load Balancer',
      'ACM',
      'Google Play Console',
      'AppHive',
    ],
    achievements: [
      {
        description:
          'Built the delivery and ride-hailing app from scratch: mobile architecture, GraphQL API and AWS infrastructure.',
      },
      {
        description:
          'Integrated payment gateways and took them, validated, all the way to production.',
      },
      { description: 'Implemented real-time push notifications for delivery drivers.' },
    ],
    legacy: {
      title: 'Finance module',
      description:
        "I brought the platform's revenue, commissions and payouts together in a single dashboard.",
    },
  },
};
