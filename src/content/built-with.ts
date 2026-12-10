import type { Localized } from '@/core/types/localized.type';

/** Una pieza del stack con su comentario. */
export interface BuiltWithItem {
  readonly name: string;
  readonly note: string;
}

/** Textos de la sección "Para chismosos": con qué está hecho este portafolio. */
export interface BuiltWith {
  readonly eyebrow: string;
  readonly title: string;
  readonly teaser: string;
  readonly open: string;
  readonly close: string;
  readonly stamp: string;
  readonly items: readonly BuiltWithItem[];
  readonly signoff: string;
}

export const BUILT_WITH: Localized<BuiltWith> = {
  es: {
    eyebrow: 'Zona de chismosos',
    title: '¿Con qué está hecho esto?',
    teaser: 'Si llegaste hasta aquí, te ganaste el chisme completo.',
    open: 'Abrir el expediente 👀',
    close: 'Cerrar el expediente',
    stamp: 'Confidencial (pero no tanto)',
    items: [
      {
        name: 'Next.js 16',
        note: 'El esqueleto. Rápido y con buen SEO, para que Google también me encuentre.',
      },
      {
        name: 'React + React Compiler',
        note: 'Componentes por todos lados; el compilador optimiza para que yo no me pelee con useMemo.',
      },
      {
        name: 'TypeScript estricto',
        note: 'Prefiero que el editor me regañe a mí y no producción.',
      },
      {
        name: 'Tailwind CSS 4',
        note: 'Estilos sin salir del componente. El beige no se eligió solo.',
      },
      { name: 'Motion', note: 'Todas las animaciones que viste. Sí, también Milo asomándose.' },
      { name: 'Lenis', note: 'El scroll suavecito de la galería horizontal.' },
      { name: 'next-intl', note: 'Español e inglés sin hacer dos sitios.' },
      {
        name: 'Groq',
        note: 'El cerebro de Milo: rápido y barato, con límite diario para no quebrar.',
      },
      { name: 'Resend', note: 'Los correos de contacto y de reseñas me llegan directo.' },
      { name: 'Upstash Redis', note: 'Donde viven las reseñas de mi equipo.' },
      { name: 'Vercel', note: 'Donde vive todo esto.' },
      {
        name: 'ESLint + Prettier + Husky',
        note: 'Si el código no pasa el lint, no hay commit. Así de simple.',
      },
      {
        name: 'Claude (IA)',
        note: 'Mi copiloto para construirlo: yo decidí qué y cómo; la IA tecleó rápido.',
      },
    ],
    signoff: 'Hecho en Puebla, con café y Bad Bunny de fondo 🎧',
  },
  en: {
    eyebrow: 'Nosy corner',
    title: 'What is this built with?',
    teaser: 'If you made it this far, you earned the full gossip.',
    open: 'Open the file 👀',
    close: 'Close the file',
    stamp: 'Confidential (sort of)',
    items: [
      {
        name: 'Next.js 16',
        note: 'The skeleton. Fast and SEO-friendly, so Google can find me too.',
      },
      {
        name: 'React + React Compiler',
        note: "Components everywhere; the compiler optimizes so I don't have to fight useMemo.",
      },
      {
        name: 'Strict TypeScript',
        note: "I'd rather get scolded by my editor than by production.",
      },
      {
        name: 'Tailwind CSS 4',
        note: "Styles without leaving the component. The beige didn't pick itself.",
      },
      { name: 'Motion', note: 'Every animation you saw. Yes, Milo peeking out too.' },
      { name: 'Lenis', note: 'The smooth scroll in the horizontal gallery.' },
      { name: 'next-intl', note: 'Spanish and English without building two sites.' },
      {
        name: 'Groq',
        note: "Milo's brain: fast and cheap, with a daily limit so I don't go broke.",
      },
      { name: 'Resend', note: 'Contact and review emails land straight in my inbox.' },
      { name: 'Upstash Redis', note: "Where my team's reviews live." },
      { name: 'Vercel', note: 'Where all of this lives.' },
      {
        name: 'ESLint + Prettier + Husky',
        note: "If the code doesn't pass lint, there's no commit. Simple as that.",
      },
      {
        name: 'Claude (AI)',
        note: 'My copilot for building it: I decided what and how; the AI just typed fast.',
      },
    ],
    signoff: 'Made in Puebla, with coffee and Bad Bunny in the background 🎧',
  },
};
