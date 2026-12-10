/**
 * Recomendaciones aprobadas que se muestran en el portafolio.
 *
 * Cada correo de "/recomendar" trae un bloque listo: pégalo dentro del arreglo.
 * Si el arreglo está vacío, la sección no aparece.
 */
export interface Recommendation {
  readonly name: string;
  readonly role?: string;
  readonly relation?: string;
  readonly linkedin?: string;
  /** Calificación de 1 a 5. */
  readonly rating: number;
  readonly text: string;
}

export const RECOMMENDATIONS: readonly Recommendation[] = [
  {
    name: 'Enrique Bouchet',
    role: 'Full Stack Developer',
    relation: 'Fue mi líder',
    linkedin: 'https://www.linkedin.com/in/enrique-bouchet-b873b9285',
    rating: 5,
    text: 'Explica con paciencia y ayuda a crecer a los demás. Resuelve problemas técnicos difíciles con calma. Toma buenas decisiones de arquitectura y de nube. Es directo y honesto, siempre con respeto. Lo volvería a elegir para trabajar en equipo. Buen compañero, aunque a veces podía delegar más.',
  },
  {
    name: 'Jorge Ruiz',
    role: 'Desarrollador de Odoo',
    relation: 'Fui parte de su equipo',
    rating: 5,
    text: 'Es un líder que da confianza y respalda a su equipo. Explica con paciencia y ayuda a crecer a los demás. Programa con calidad y cuida los detalles. Hace que el equipo se sienta escuchado. Lo volvería a elegir para trabajar en equipo. Correcto en general, sin nada negativo que destacar. Toma buenas decisiones de arquitectura y de nube. Resuelve problemas técnicos difíciles con calma. Cumple lo que promete y comunica con claridad. Es directo y honesto, siempre con respeto. Mejoró nuestros procesos y la forma de trabajar.',
  },
  {
    name: 'Emmanuel Cortes',
    role: 'Gerente de desarrollo de software',
    relation: 'Fui su jefe/a',
    rating: 4,
    text: 'Es directo y honesto, siempre con respeto. Mejoró nuestros procesos y la forma de trabajar. Técnicamente sólido; la comunicación podía ser más frecuente. Es directo; a veces convenía suavizar un poco el mensaje.',
  },
];
