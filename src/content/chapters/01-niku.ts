import { CareerStage } from '@/core/enums/career-stage.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Localized } from '@/core/types/localized.type';

/** Datos que no cambian con el idioma. */
const BASE = {
  slug: 'niku',
  company: 'Niku Tecnología',
  stage: CareerStage.CODE,
  period: { start: { year: 2021, month: 2 }, end: { year: 2024, month: 11 } },
  brand: { color: '#2757a8', monogram: 'NK', logoSrc: '/images/logos/niku-pin.jpg' },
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
    challenge: {
      title: 'Construir una plataforma completa siendo desarrollador jr',
      situation:
        'Niku quería lanzar desde cero una app de delivery y taxis, y yo apenas empezaba mi carrera.',
      obstacle:
        'Tenía que responder por móvil, backend, pagos e infraestructura a la vez, sin un senior que marcara el camino.',
      actions: [
        'Propuse la arquitectura móvil y una API GraphQL para avanzar rápido sin rehacer después.',
        'Monté la infraestructura en AWS y aprendí a operarla sobre la marcha.',
        'Integré las pasarelas de pago y las validé paso a paso hasta producción.',
      ],
      result:
        'La plataforma quedó operando con pagos reales, CMS de operación y un módulo financiero.',
      lesson: 'Aquí aprendí a hacerme cargo de un producto de principio a fin.',
    },
    role: 'Desarrollador jr · responsable de la plataforma',
    context:
      'Startup de movilidad en Puebla que estaba armando desde cero una app de delivery y taxis, con un equipo de 8 desarrolladores.',
    impact:
      'Diseñé y construí la plataforma completa: app móvil, pagos, CMS e infraestructura en AWS.',
    story:
      'Llegué a Niku en 2021 con ganas de construir algo desde cero, y eso fue justo lo que pasó: me dieron libertad para proponer la arquitectura y terminé respondiendo por móvil, backend, pagos e infraestructura. Cuando la empresa decidió pausar el producto, me quedé a acompañar el cierre durante 2024 mientras arrancaba mis siguientes retos; por eso las fechas se cruzan con Orbe y B Life.',
    scope: {
      people: 0,
      systems: ['App móvil de delivery y taxis', 'CMS de operación', 'Infraestructura en AWS'],
    },
    highlights: [
      'Diseñé y desarrollé la arquitectura de la app móvil de delivery y taxis.',
      'Configuré la infraestructura y los servicios web en AWS.',
      'Construí un CMS para gestionar producto, clientes, repartidores y dispersión de dinero.',
      'Integré las pasarelas de pago Openpay y Conekta y las validé hasta producción.',
      'Creé un dashboard financiero de ingresos, comisiones y dispersiones.',
      'Implementé notificaciones push para repartidores.',
      'Desarrollé una API que genera reportes semanales en PDF y los envía por correo a cada cliente.',
      'Construí un servicio que cifra las CLABEs interbancarias de los clientes antes de que las usen los sistemas administrativos.',
      'Concilié el pago de comisiones con un webhook en Node.js conectado al tablero financiero.',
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
      'Next.js',
      'PHP',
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
    challenge: {
      title: 'Building a full platform as a junior developer',
      situation:
        'Niku wanted to launch a delivery and ride-hailing app from scratch, and I was just starting my career.',
      obstacle:
        'I had to own mobile, backend, payments and infrastructure at once, without a senior to set the path.',
      actions: [
        'I proposed the mobile architecture and a GraphQL API to move fast without rework later.',
        'I set up the AWS infrastructure and learned to run it along the way.',
        'I integrated the payment gateways and validated them step by step up to production.',
      ],
      result: 'The platform went live with real payments, an operations CMS and a finance module.',
      lesson: 'This is where I learned to own a product from start to finish.',
    },
    role: 'Junior developer · owned the platform',
    context:
      'A mobility startup in Puebla building a delivery and ride-hailing app from scratch, with a team of 8 developers.',
    impact:
      'I designed and built the entire platform: mobile app, payments, CMS and AWS infrastructure.',
    story:
      "I joined Niku in 2021 wanting to build something from scratch, and that's exactly what happened: they gave me room to propose the architecture and I ended up owning mobile, backend, payments and infrastructure. When the company decided to pause the product, I stayed on to help wind it down during 2024 while I started my next challenges; that's why the dates overlap with Orbe and B Life.",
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
      'Built an API that generates weekly PDF reports and emails them to each client.',
      "Built a service that encrypts clients' bank account numbers (CLABE) before administrative systems use them.",
      'Reconciled commission payouts through a Node.js webhook connected to the financial dashboard.',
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
      'Next.js',
      'PHP',
    ],
    achievements: [
      {
        description:
          'Built the delivery and ride-hailing app from scratch: mobile architecture, GraphQL API and AWS infrastructure.',
      },
      {
        description:
          'Integrated the Openpay and Conekta payment gateways and validated them through production.',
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
