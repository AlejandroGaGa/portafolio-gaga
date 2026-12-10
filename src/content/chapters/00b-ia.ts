import { CareerStage } from '@/core/enums/career-stage.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Localized } from '@/core/types/localized.type';

/** Datos que no cambian con el idioma. */
const BASE = {
  slug: 'ia',
  stage: CareerStage.ORGANIZATION,
  // Justo después del capítulo 0: el orden de la cronología se toma de la fecha de inicio.
  period: { start: { year: 1999, month: 2 }, end: null },
  brand: { color: '#141210', monogram: 'IA', effect: 'ai' },
  scope: { people: 0, systems: [] },
  highlights: [],
  stack: [
    'Claude',
    'MCP',
    'Gemini',
    'Cursor',
    'Infraestructura como código',
    'GitHub Actions',
    'Jira',
    'Confluence',
  ],
  legacy: { title: '', description: '' },
} as const;

/**
 * Capítulo especial: cómo he usado la IA a mi favor, en infraestructura, procesos y equipo.
 */
export const IA_CHAPTER: Localized<Chapter> = {
  es: {
    ...BASE,
    company: 'Cómo he usado la IA a mi favor',
    role: 'Cómo he usado la IA a mi favor',
    periodLabel: 'En curso',
    context: 'La IA no reemplaza el criterio: lo multiplica cuando hay reglas claras.',
    impact:
      'Llevé a personas que no programan, pero creaban apps con IA, a un flujo de desarrollo seguro sin que tuvieran que aprender nada técnico.',
    story:
      'Uso la IA como una herramienta más del equipo, con reglas: cada una tiene un trabajo claro y todo lo que produce pasa por validación. Así ganamos velocidad sin perder seguridad ni calidad.',
    achievements: [
      {
        description:
          'Las apps creadas por personas que no programan ahora viven en repositorios, con ambientes y validación de TI.',
      },
      {
        description:
          'Las credenciales viven centralizadas: las integraciones se piden por plantilla.',
      },
      {
        description:
          'Releases y documentación automatizados: el equipo solo resuelve conflictos y valida.',
      },
    ],
    aiStory: {
      tools: [
        { name: 'Claude', use: 'Crear MCPs y estandarizar la documentación técnica y de negocio.' },
        { name: 'Gemini', use: 'Agente de compliance que revisa cada pull request.' },
        { name: 'Cursor', use: 'Apoyo para las decisiones visuales y de interfaz.' },
      ],
      caseTitle: 'Ordenar la adopción de IA en áreas no técnicas',
      problems: [
        'Un camino claro para llevar a producción lo que personas de otras áreas creaban con IA.',
        'Un repositorio y ambientes de desarrollo y producción para cada app.',
        'Un manejo centralizado y seguro de credenciales e integraciones.',
        'Validación de TI antes de publicar, sin frenar a nadie.',
      ],
      solution: [
        'Creé un MCP que se instala con capacidades limitadas para cada persona y nunca le habla técnico.',
        'El MCP monta la infraestructura con infraestructura como código, devuelve una liga y le pide enviarla a TI para validación.',
        'Antes de programar, le pide definir el proceso de negocio.',
        'Un agente de Gemini revisa el compliance de cada pull request.',
        'Cada app recibe un dominio de desarrollo y uno de producción.',
        'Integraciones por plantilla: cada app solicita el servicio y las credenciales se administran de forma centralizada.',
      ],
      outcome:
        'Las personas que no programan quedaron dentro de un flujo de desarrollo seguro sin darse cuenta: crean sus apps como siempre y el proceso, la infraestructura y la validación pasan por detrás.',
      practices: [
        {
          title: 'Bot de releases',
          description:
            'El desarrollador abre su pull request ligado a la tarea de Jira y el bot fabrica los cherry-picks. Su único trabajo manual es resolver conflictos cuando los hay.',
        },
        {
          title: 'Documentación con estándar',
          description:
            'Un estándar montado en Claude genera la documentación, lista para que un responsable de negocio y el desarrollador la validen. Se publica versionada en Confluence.',
        },
      ],
    },
  },
  en: {
    ...BASE,
    company: 'How I use AI to my advantage',
    role: 'How I use AI to my advantage',
    periodLabel: 'Ongoing',
    context: "AI doesn't replace judgment: it multiplies it when there are clear rules.",
    impact:
      "I brought people who don't code, but were building apps with AI, into a secure development flow without them having to learn anything technical.",
    story:
      'I use AI as one more team tool, with rules: each one has a clear job and everything it produces goes through validation. We gain speed without losing security or quality.',
    achievements: [
      {
        description:
          "Apps built by people who don't code now live in repositories, with environments and IT validation.",
      },
      {
        description:
          'Credentials live in one secure place: integrations are requested through templates.',
      },
      {
        description:
          'Automated releases and documentation: the team only resolves conflicts and validates.',
      },
    ],
    aiStory: {
      tools: [
        {
          name: 'Claude',
          use: 'Building MCPs and standardizing technical and business documentation.',
        },
        { name: 'Gemini', use: 'A compliance agent that reviews every pull request.' },
        { name: 'Cursor', use: 'Support for visual and interface decisions.' },
      ],
      caseTitle: 'Bringing order to AI adoption in non-technical teams',
      problems: [
        'A clear path to production for what people in other areas were building with AI.',
        'A repository plus development and production environments for each app.',
        'Centralized, secure handling of credentials and integrations.',
        'IT validation before publishing, without slowing anyone down.',
      ],
      solution: [
        'I built an MCP installed with limited capabilities for each person that never talks technical to them.',
        'The MCP provisions the infrastructure as code, returns a link and asks them to send it to IT for validation.',
        'Before coding, it asks them to define the business process.',
        'A Gemini agent checks every pull request for compliance.',
        'Each app gets a development domain and a production domain.',
        'Template-based integrations: each app requests the service and credentials are managed centrally.',
      ],
      outcome:
        "People who don't code ended up inside a secure development flow without noticing: they build their apps as usual while the process, infrastructure and validation happen behind the scenes.",
      practices: [
        {
          title: 'Release bot',
          description:
            'Developers open a pull request linked to their Jira task and the bot builds the cherry-picks. Their only manual work is resolving conflicts when there are any.',
        },
        {
          title: 'Standardized documentation',
          description:
            'A standard set up in Claude generates the documentation, ready for a business owner and the developer to validate. It is published, versioned, in Confluence.',
        },
      ],
    },
  },
};
