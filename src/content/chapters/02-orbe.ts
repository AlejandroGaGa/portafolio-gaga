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
      lesson: 'En un sistema maduro, mejorar es medir primero y cambiar con cuidado.',
    },
    role: 'Desarrollador fullstack',
    context:
      'Afianzadora con un software interno sólido y un equipo de 11 desarrolladores dedicado a la emisión de pólizas.',
    impact:
      'Simplifiqué la emisión de pólizas: formularios de 7 a 3 pasos y descargas masivas automatizadas.',
    story:
      'En 2024 busqué un producto maduro con procesos establecidos para fortalecer mi disciplina de entrega. En Orbe trabajé con un equipo de 11 desarrolladores bajo GitFlow y QA, convirtiendo los requerimientos de UX/UI y PMO en funcionalidades listas para producción. Combiné este rol con B Life desde febrero, y en octubre decidí concentrarme por completo en B Life, donde el alcance era mayor.',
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
    ],
    stack: ['Laravel', 'PHP', 'React', 'Redux', 'PostgreSQL', 'Amazon SES', 'Docker', 'GitFlow'],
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
      lesson: 'In a mature system, improving means measuring first and changing carefully.',
    },
    role: 'Full-stack developer',
    context:
      'A surety company with solid in-house software and an 11-developer team focused on policy issuance.',
    impact:
      'I simplified policy issuance: forms cut from 7 to 3 steps and automated bulk downloads.',
    story:
      'In 2024 I looked for a mature product with established processes to strengthen my delivery discipline. At Orbe I worked with an 11-developer team under GitFlow and QA, turning UX/UI and PMO requirements into production-ready features. I combined this role with B Life starting in February, and in October I decided to focus fully on B Life, where the scope was larger.',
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
    ],
    stack: ['Laravel', 'PHP', 'React', 'Redux', 'PostgreSQL', 'Amazon SES', 'Docker', 'GitFlow'],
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
