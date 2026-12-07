/**
 * Alcance de las responsabilidades dentro de una empresa.
 */
export interface ChapterScope {
  /** Personas a cargo directo o indirecto; `0` si no aplica. */
  readonly people: number;
  /** Sistemas o productos bajo responsabilidad. */
  readonly systems: readonly string[];
  /** Presupuesto gestionado, ya formateado, si se puede mencionar. */
  readonly budget?: string;
}
