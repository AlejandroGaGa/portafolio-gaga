import { CareerStage } from '@/core/enums/career-stage.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Localized } from '@/core/types/localized.type';

/** Datos que no cambian con el idioma. */
const BASE = {
  slug: 'b-life',
  company: 'B Life',
  stage: CareerStage.TEAMS,
  period: { start: { year: 2025, month: 7 }, end: null },
  brand: { color: '#1c1c1c', monogram: 'BL', logoSrc: '/images/logos/b-life.png' },
} as const;

/**
 * Capítulo 05: B Life, en español e inglés.
 *
 * @remarks
 * Color de marca tomado del logo de la empresa.
 */
export const B_LIFE_CHAPTER: Localized<Chapter> = {
  es: {
    ...BASE,
    challenge: {
      title: 'Recortar 75 % de la nube sin frenar al equipo',
      situation:
        'Al asumir la gerencia, la factura de AWS rondaba los USD 20 mil al mes y el equipo de 13 personas tenía entregas comprometidas.',
      obstacle:
        'Había que bajar costos sin pausar el desarrollo ni arriesgar sistemas de alta sensibilidad operativa.',
      actions: [
        'Analicé cada servicio y migré proyectos a alternativas más eficientes.',
        'Estandaricé el flujo con GitFlow, releases cortos y QA para no perder ritmo.',
        'Prioricé con PMO para que la migración no compitiera con las entregas.',
      ],
      result: 'La factura bajó a unos USD 5 mil al mes (−75 %) y el equipo siguió entregando.',
      lesson: 'Liderar es tomar decisiones difíciles sin que el equipo cargue con el golpe.',
    },
    role: 'Gerente de desarrollo de software',
    context:
      'E-commerce creciendo a toda velocidad que necesitaba estándares, estabilidad y alguien que pusiera orden técnico.',
    impact:
      'Lidero a 13 personas, reduje 75 % la factura de AWS y estandaricé cómo entrega todo el equipo.',
    story:
      'Regresé a B Life porque creo en el producto y quería construir con más alcance. Desde nube y DevOps armé un proceso de desarrollo para todos: GitFlow, capacitación y releases cortos con QA y UX/UI. Por esos resultados me nombraron gerente de desarrollo de software en febrero de 2026, y hoy lidero a un equipo de 13 personas.',
    scope: {
      people: 13,
      systems: [
        '+7 proyectos en producción',
        'Backend · Frontend · QA · PMO · Nube',
        'Integraciones 3PL y fulfillment',
      ],
    },
    highlights: [
      'Estandaricé el proceso con GitFlow y capacité a todo el equipo.',
      'Sumé releases cortos con QA y UX/UI dentro del flujo.',
      'Priorizo y doy seguimiento a cada etapa junto con PMO.',
      'Lideré implementaciones 3PL y acuerdos con paqueterías y fulfillments.',
      'Defino arquitectura e infraestructura para sistemas de alta sensibilidad operativa.',
      'Separé la documentación técnica, de software y de negocio, con artefactos versionados.',
      'Negocié salarios para el equipo, justificados por sus entregas.',
    ],
    stack: [
      'AWS',
      'Multirregión',
      'GitFlow',
      'Code review',
      'CI/CD',
      'QA',
      'Claude (IA)',
      'Integraciones 3PL',
    ],
    achievements: [
      {
        metric: '−75 %',
        description:
          'en la factura mensual de AWS (de ~USD 20 mil a 5 mil) al migrar proyectos a otros servicios.',
      },
      { metric: '4', description: 'personas promovidas a puestos que agilizaron la entrega.' },
      {
        description:
          'Entregué en una semana un proyecto prioritario para la empresa, coordinando a todo el equipo.',
      },
    ],
    legacy: {
      title: 'Un equipo que funciona sin mí',
      description:
        'Code review, GitFlow, DevOps, QA y documentación; líderes que resuelven y control técnico sobre lo que otras áreas crean con IA.',
    },
  },
  en: {
    ...BASE,
    challenge: {
      title: 'Cutting cloud costs by 75% without slowing the team',
      situation:
        'When I became manager, the AWS bill was around USD 20k a month and the 13-person team had committed deliveries.',
      obstacle:
        'Costs had to come down without pausing development or putting highly sensitive systems at risk.',
      actions: [
        'I reviewed every service and moved projects to more efficient alternatives.',
        'I standardized the flow with GitFlow, short releases and QA to keep the pace.',
        'I prioritized with PMO so the migration never competed with deliveries.',
      ],
      result: 'The bill dropped to about USD 5k a month (−75%) and the team kept shipping.',
      lesson: 'Leading means making hard calls without the team taking the hit.',
    },
    role: 'Software development manager',
    context:
      'A fast-growing e-commerce that needed standards, stability and someone to bring technical order.',
    impact:
      'I lead 13 people, cut the AWS bill by 75% and standardized how the whole team delivers.',
    story:
      'I came back to B Life because I believe in the product and wanted to build with a bigger scope. From cloud and DevOps I set up one development process for everyone: GitFlow, training and short releases with QA and UX/UI. Those results got me named software development manager in February 2026, and today I lead a team of 13 people.',
    scope: {
      people: 13,
      systems: [
        '7+ projects in production',
        'Backend · Frontend · QA · PMO · Cloud',
        '3PL and fulfillment integrations',
      ],
    },
    highlights: [
      'I standardized the process with GitFlow and trained the whole team.',
      'I added short releases with QA and UX/UI built into the flow.',
      'I prioritize and track every stage alongside PMO.',
      'I led 3PL implementations and agreements with carriers and fulfillment partners.',
      'I define architecture and infrastructure for operationally sensitive systems.',
      'I split technical, software and business documentation, with versioned artifacts.',
      'I negotiated salaries for the team, backed by their delivery.',
    ],
    stack: [
      'AWS',
      'Multi-region',
      'GitFlow',
      'Code review',
      'CI/CD',
      'QA',
      'Claude (AI)',
      '3PL integrations',
    ],
    achievements: [
      {
        metric: '−75%',
        description:
          'on the monthly AWS bill (from ~USD 20K to 5K) by moving projects to other services.',
      },
      { metric: '4', description: 'people promoted into roles that sped up delivery.' },
      {
        description:
          'Delivered a top-priority project for the company in one week, coordinating the whole team.',
      },
    ],
    legacy: {
      title: 'A team that works without me',
      description:
        'Code review, GitFlow, DevOps, QA and documentation; leaders who solve problems, and technical control over what other areas build with AI.',
    },
  },
};
