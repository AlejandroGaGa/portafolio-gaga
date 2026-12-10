import { ABOUT } from '@/content/about';
import { CHAPTERS } from '@/content/chapters/chapter-list';
import { PROFILE } from '@/content/profile';
import { RECRUITER_FAQ } from '@/content/recruiter-faq';
import { Locale } from '@/core/enums/locale.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { isWorkChapter } from '@/shared/utils/is-work-chapter';

/** Pregunta frecuente con respuesta escrita de antemano (no consume IA). */
export interface MiloFaq {
  readonly question: string;
  readonly answer: string;
}

function periodText(chapter: Chapter): string {
  const { start, end } = chapter.period;
  const from = `${String(start.month)}/${String(start.year)}`;
  return end ? `${from} - ${String(end.month)}/${String(end.year)}` : `${from} - hoy`;
}

function chapterText(chapter: Chapter): string {
  return [
    `## ${chapter.company} (${chapter.role}, ${periodText(chapter)})`,
    chapter.client ? `Cliente: ${chapter.client.name}` : '',
    `Impacto: ${chapter.impact}`,
    `Contexto: ${chapter.context} ${chapter.story}`,
    `Logros: ${chapter.achievements.map((a) => `${a.metric ?? ''} ${a.description}`.trim()).join(' | ')}`,
    `Qué hizo: ${chapter.highlights.join(' | ')}`,
    `Tecnologías: ${chapter.stack.join(', ')}`,
    `Lo que dejó: ${chapter.legacy.title}. ${chapter.legacy.description}`,
    chapter.challenge
      ? `Reto más fuerte: ${chapter.challenge.title}. ${chapter.challenge.situation} ${chapter.challenge.obstacle} Qué hizo: ${chapter.challenge.actions.join(' ')} Resultado: ${chapter.challenge.result}`
      : '',
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * Todo lo que Milo sabe, en texto plano, tomado del contenido publicado del sitio.
 */
export function buildMiloKnowledge(locale: Locale): string {
  const profile = PROFILE[locale];
  const about = ABOUT[locale];
  const work = CHAPTERS.map((chapter) => chapter[locale]).filter(isWorkChapter);
  return [
    `# ${profile.fullName} — ${profile.headline}`,
    `Correo: ${profile.email} · LinkedIn: ${profile.linkedinUrl}`,
    `# Quién es\n${about.intro}`,
    `# Pasatiempos\n${about.hobbies.map((h) => `- ${h.title}: ${h.description}`).join('\n')}`,
    `# Valores\n${about.values.map((v) => `- ${v.title}: ${v.description}`).join('\n')}`,
    `# Siguiente meta\n${about.nextGoal}`,
    `# Respuestas de Alejandro a preguntas de reclutamiento\n${RECRUITER_FAQ[locale].map((item) => `- ${item.topic}: ${item.answer}`).join('\n')}`,
    aiSection(locale),
    `# Experiencia (orden cronológico)\n${work.map(chapterText).join('\n\n')}`,
  ].join('\n\n');
}

/** Cómo usa la IA, desde el capítulo especial. */
function aiSection(locale: Locale): string {
  const ai = CHAPTERS.map((chapter) => chapter[locale]).find((chapter) => chapter.aiStory)?.aiStory;
  if (!ai) return '';
  return [
    '# Cómo usa la IA a su favor',
    ai.tools.map((tool) => `- ${tool.name}: ${tool.use}`).join('\n'),
    `Caso: ${ai.caseTitle}. Problema: ${ai.problems.join(' ')} Solución: ${ai.solution.join(' ')} Resultado: ${ai.outcome}`,
    ai.practices.map((practice) => `- ${practice.title}: ${practice.description}`).join('\n'),
  ].join('\n');
}

/** Tecnologías únicas de todos los capítulos de trabajo. */
function allTechnologies(locale: Locale): readonly string[] {
  const stacks = CHAPTERS.flatMap((chapter) => chapter[locale].stack);
  return [...new Set(stacks)];
}

/**
 * Todas las preguntas clave: las generales más las de reclutamiento, sin repetir tema.
 */
export function buildMiloKeyQuestions(locale: Locale): readonly MiloFaq[] {
  const recruiter = RECRUITER_FAQ[locale].map(({ question, answer }) => ({ question, answer }));
  const general = buildMiloFaqs(locale).filter(
    (faq) =>
      ![
        '¿Qué busca?',
        '¿Por qué contratarlo?',
        'What is he looking for?',
        'Why hire him?',
      ].includes(faq.question),
  );
  return [buildContactFaq(locale), ...general, ...recruiter];
}

/**
 * Preguntas típicas de un reclutador, respondidas con el contenido del sitio.
 */
export function buildMiloFaqs(locale: Locale): readonly MiloFaq[] {
  const about = ABOUT[locale];
  const work = CHAPTERS.map((chapter) => chapter[locale]).filter(isWorkChapter);
  const current = work.at(-1);
  const hobbies = about.hobbies.map((hobby) => hobby.title).join(', ');
  const technologies = allTechnologies(locale).slice(0, 24).join(', ');
  const companies = work.map((chapter) => chapter.company);
  const uniqueCompanies = [...new Set(companies)].join(', ');

  if (locale === Locale.EN) {
    return [
      {
        question: 'What does he do today?',
        answer: `Today he is ${current?.role.toLowerCase() ?? 'software development manager'} at ${current?.company ?? 'B Life'}, but he still codes: he is a fullstack developer and tech lead at once. ${current?.impact ?? ''}`,
      },
      {
        question: 'Which technologies does he know?',
        answer: `Across his projects he has worked with ${technologies}, among others.`,
      },
      {
        question: 'What was his biggest challenge?',
        answer:
          'Taking over as manager at B Life: he cut the monthly AWS bill by about 75% (from ~USD 20k to 5k) by moving projects to other services, while keeping the team delivering.',
      },
      {
        question: 'What are his hobbies?',
        answer: `Outside of work: ${hobbies}. He also shares food videos on TikTok.`,
      },
      {
        question: 'What is he looking for?',
        answer: `${RECRUITER_FAQ[locale][0]?.answer ?? ''} ${RECRUITER_FAQ[locale][1]?.answer ?? ''}`,
      },
      {
        question: 'Why hire him?',
        answer: RECRUITER_FAQ[locale][6]?.answer ?? '',
      },
      {
        question: 'Where has he worked?',
        answer: `${uniqueCompanies}. Open each company in the timeline to see what he built there.`,
      },
    ];
  }
  return [
    {
      question: '¿A qué se dedica hoy?',
      answer: `Hoy es ${current?.role.toLowerCase() ?? 'gerente de desarrollo de software'} en ${current?.company ?? 'B Life'}, pero sigue programando: es desarrollador fullstack y líder técnico a la vez. ${current?.impact ?? ''}`,
    },
    {
      question: '¿Qué tecnologías conoce?',
      answer: `En sus proyectos ha trabajado con ${technologies}, entre otras.`,
    },
    {
      question: '¿Cuál ha sido su mayor reto?',
      answer:
        'Asumir la gerencia en B Life: redujo cerca de 75 % la factura mensual de AWS (de ~USD 20 mil a 5 mil) migrando proyectos a otros servicios, sin que el equipo dejara de entregar.',
    },
    {
      question: '¿Cuáles son sus pasatiempos?',
      answer: `Fuera del trabajo: ${hobbies}. También comparte videos de comida en TikTok.`,
    },
    {
      question: '¿Qué busca?',
      answer: `${RECRUITER_FAQ[locale][0]?.answer ?? ''} ${RECRUITER_FAQ[locale][1]?.answer ?? ''}`,
    },
    {
      question: '¿Por qué contratarlo?',
      answer: RECRUITER_FAQ[locale][6]?.answer ?? '',
    },
    {
      question: '¿Dónde ha trabajado?',
      answer: `${uniqueCompanies}. Abre cada empresa en el recorrido para ver qué construyó ahí.`,
    },
  ];
}

/** Detecta si una pregunta libre pide datos de contacto (se responde sin IA). */
export function isContactQuestion(question: string): boolean {
  return /contact|correo|e-?mail|linkedin|comunic|escrib(o|irle)|reach|hablar con (él|el|alejandro)|get in touch/i.test(
    question,
  );
}

/** Respuesta con el correo y el LinkedIn de Alejandro. */
export function buildContactFaq(locale: Locale): MiloFaq {
  const { email, linkedinUrl } = PROFILE[locale];
  return locale === Locale.EN
    ? {
        question: 'How can I contact him?',
        answer: `Sure! You can email him at ${email} or message him here: ${linkedinUrl} He usually replies quickly 🙌`,
      }
    : {
        question: '¿Cómo lo contacto?',
        answer: `¡Claro! Puedes escribirle a ${email} o mandarle mensaje por ${linkedinUrl} Suele responder rápido 🙌`,
      };
}
