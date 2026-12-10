import { CareerStage } from '@/core/enums/career-stage.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Localized } from '@/core/types/localized.type';

/** Datos que no cambian con el idioma. */
const BASE = {
  slug: 'orbe',
  company: 'Orbe Seguros y Fianzas',
  stage: CareerStage.CODE,
  period: { start: { year: 2024, month: 2 }, end: { year: 2024, month: 10 } },
  brand: { color: '#01274c', monogram: 'OR', logoSrc: '/images/logos/orbe.png' },
} as const;

/**
 * Capítulo 02: Orbe Seguros y Fianzas, en español e inglés.
 *
 * @remarks
 * Color de marca tomado del logo de la empresa.
 */
export const ORBE_CHAPTER: Localized<Chapter> = {
  es: {
    ...BASE,
    tag: 'En paralelo con B Life',
    challenge: {
      title: 'Simplificar la emisión de pólizas sin romper un sistema maduro',
      situation:
        'Orbe tenía un software interno sólido, con 11 desarrolladores y procesos estrictos de GitFlow y QA.',
      obstacle:
        'Emitir una póliza tomaba 7 pasos y la descarga por persona era manual, pero cualquier cambio podía afectar un proceso crítico.',
      actions: [
        'Analicé cómo se usaban los formularios para detectar datos repetidos.',
        'Reutilicé información con Redux para quitar pasos sin perder validaciones.',
        'Automaticé la descarga masiva con un enlace enviado por correo.',
      ],
      result: 'Los formularios pasaron de 7 a 3 pasos y la descarga masiva dejó de ser manual.',
      lesson: 'En un sistema maduro, primero entiendes y luego mueves, con cuidado.',
    },
    role: 'Desarrollador fullstack',
    context:
      'Afianzadora con un sistema interno ya maduro y un equipo de 11 desarrolladores dedicado a la emisión de pólizas.',
    impact:
      'Simplifiqué la emisión de pólizas: formularios de 7 a 3 pasos y descargas masivas automatizadas.',
    story:
      'En 2024 quise trabajar en un producto maduro, con procesos bien puestos, para ordenar mi forma de entregar. En Orbe trabajé con 11 desarrolladores bajo GitFlow y QA, aterrizando lo que pedían UX/UI y PMO en funcionalidades listas para producción. Lo combiné con B Life desde febrero y en octubre decidí quedarme solo en B Life, donde había más por construir.',
    scope: {
      people: 0,
      systems: ['Emisión de pólizas', 'Laravel · React · PostgreSQL', 'AWS SES'],
    },
    highlights: [
      'Mejoré de forma continua las aplicaciones de emisión de pólizas.',
      'Convertí las necesidades de UX/UI y PMO en funcionalidades con sus casos de uso.',
      'Desarrollé formularios dinámicos para los procesos de emisión.',
      'Entregué a QA con GitFlow y validé cada cambio antes de producción.',
      'Resolví issues críticos.',
      'Armé correos transaccionales con plantillas HTML en Amazon SES.',
      'Creé notificaciones configurables en el dashboard: certificados, errores, facturas y pagos.',
      'Agrupé en un ZIP los PDF de facturas para descargarlos de una sola vez.',
      'Desarrollé un sistema de inventario para emitir notas sin valor fiscal.',
      'Construí el sitio web publicitario con Next.js y Tailwind CSS.',
    ],
    stack: [
      'Laravel',
      'PHP',
      'React',
      'Redux',
      'Next.js',
      'PostgreSQL',
      'MySQL',
      'Amazon SES',
      'Docker',
    ],
    achievements: [
      {
        metric: 'De 7 a 3',
        description:
          'pasos en los formularios de emisión, tras analizar su uso y reutilizar datos con Redux.',
      },
      {
        description:
          'Automaticé la descarga masiva de pólizas por persona, con enlace por correo; antes era manual.',
      },
      {
        description:
          'Dejé los proyectos del equipo listos para levantarse con un solo comando gracias a Docker.',
      },
    ],
    legacy: {
      title: 'Emisión más simple',
      description:
        'Les dejé formularios más cortos, la descarga masiva por correo, políticas IAM para el equipo y entornos con Docker.',
    },
  },
  en: {
    ...BASE,
    tag: 'In parallel with B Life',
    challenge: {
      title: 'Simplifying policy issuance without breaking a mature system',
      situation:
        'Orbe had solid in-house software, 11 developers and strict GitFlow and QA processes.',
      obstacle:
        'Issuing a policy took 7 steps and per-person downloads were manual, yet any change could affect a critical process.',
      actions: [
        'I analyzed how the forms were used to spot repeated data.',
        'I reused information with Redux to remove steps without losing validations.',
        'I automated bulk downloads with a link sent by email.',
      ],
      result: 'Forms went from 7 to 3 steps and bulk downloads stopped being manual.',
      lesson: 'In a mature system, you understand first and change second, carefully.',
    },
    role: 'Full-stack developer',
    context:
      'A surety company with a mature in-house system and a team of 11 developers focused on issuing policies.',
    impact:
      'I simplified policy issuance: forms cut from 7 to 3 steps and automated bulk downloads.',
    story:
      'In 2024 I wanted to work on a mature product with solid processes, to sharpen the way I deliver. At Orbe I worked with 11 developers under GitFlow and QA, turning what UX/UI and PMO asked for into production-ready features. I combined it with B Life from February, and in October I chose to focus only on B Life, where there was more to build.',
    scope: {
      people: 0,
      systems: ['Policy issuance', 'Laravel · React · PostgreSQL', 'AWS SES'],
    },
    highlights: [
      'I continuously improved the policy issuance applications.',
      'I turned UX/UI and PMO needs into features with their use cases.',
      'I built dynamic forms for the issuance processes.',
      'I delivered to QA through GitFlow and validated every change before production.',
      'I solved critical issues.',
      'I set up transactional emails with HTML templates on Amazon SES.',
      'Built configurable dashboard notifications: certificates, errors, invoices and payments.',
      'Bundled invoice PDFs into a single ZIP so users could download them at once.',
      'Built an inventory system to issue non-fiscal notes.',
      'Built the marketing website with Next.js and Tailwind CSS.',
    ],
    stack: [
      'Laravel',
      'PHP',
      'React',
      'Redux',
      'Next.js',
      'PostgreSQL',
      'MySQL',
      'Amazon SES',
      'Docker',
    ],
    achievements: [
      {
        metric: 'From 7 to 3',
        description: 'steps in issuance forms, after analyzing usage and reusing data with Redux.',
      },
      {
        description:
          'Automated bulk policy downloads per customer, with an emailed link; it used to be manual.',
      },
      { description: 'Made team projects ready to run with a single command thanks to Docker.' },
    ],
    legacy: {
      title: 'Simpler issuance',
      description:
        'I left them shorter forms, bulk downloads by email, IAM policies for the team and Docker-based environments.',
    },
  },
};
