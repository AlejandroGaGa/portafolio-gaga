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
  // Pega aquí los bloques que te llegan por correo.
];
