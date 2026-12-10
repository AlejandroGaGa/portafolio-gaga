/**
 * Identidad visual de la empresa usada en la portada y el fondo.
 */
export interface ChapterBrand {
  /** Color de marca en formato CSS (`#0a66c2`, `oklch(...)`). */
  readonly color: string;
  /** Ruta del logo en `/public`; si falta se pinta un monograma. */
  readonly logoSrc?: string;
  /** Iniciales para el monograma de respaldo. */
  readonly monogram: string;
  /** Efecto visual especial en lugar del logo (por ejemplo, el aura de colores de IA). */
  readonly effect?: 'ai' | 'game';
}
