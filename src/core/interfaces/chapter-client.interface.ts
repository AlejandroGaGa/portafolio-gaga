/**
 * Cliente final de un capítulo de consultoría (por ejemplo, Volkswagen vía Alten).
 */
export interface ChapterClient {
  readonly name: string;
  /** Ruta del logo en `/public`. */
  readonly logoSrc: string;
}
