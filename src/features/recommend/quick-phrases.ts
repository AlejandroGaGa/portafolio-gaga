/** Frases listas para tocar; se agregan al texto y se pueden editar. */
export const QUICK_PHRASES = [
  'Es un líder que da confianza y respalda a su equipo.',
  'Explica con paciencia y ayuda a crecer a los demás.',
  'Resuelve problemas técnicos difíciles con calma.',
  'Toma buenas decisiones de arquitectura y de nube.',
  'Cumple lo que promete y comunica con claridad.',
  'Es directo y honesto, siempre con respeto.',
  'Programa con calidad y cuida los detalles.',
  'Hace que el equipo se sienta escuchado.',
  'Mejoró nuestros procesos y la forma de trabajar.',
  'Lo volvería a elegir para trabajar en equipo.',
] as const;

/** Frases intermedias: reconocen lo bueno y señalan algo por mejorar. */
export const MIDDLE_PHRASES = [
  'Buen compañero, aunque a veces podía delegar más.',
  'Técnicamente sólido; la comunicación podía ser más frecuente.',
  'Cumple, aunque en ocasiones se carga de demasiado trabajo.',
  'Es directo; a veces convenía suavizar un poco el mensaje.',
  'Trabajamos poco tiempo juntos, pero la experiencia fue positiva.',
  'Buen líder en lo técnico; puede crecer en documentar decisiones.',
  'Correcto en general, sin nada negativo que destacar.',
] as const;

export const PHRASE_GROUPS = [
  { title: 'Lo que destacarías', phrases: QUICK_PHRASES },
  { title: 'Respuestas intermedias', phrases: MIDDLE_PHRASES },
] as const;
