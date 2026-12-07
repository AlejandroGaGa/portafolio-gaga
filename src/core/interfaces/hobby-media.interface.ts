import type { HobbyMediaKind } from '@/core/enums/hobby-media-kind.enum';

/**
 * Foto o video de un pasatiempo.
 */
export interface HobbyMedia {
  readonly kind: HobbyMediaKind;
  /** Ruta en `/public`. */
  readonly src: string;
  /** Imagen de portada del video (solo videos). */
  readonly poster?: string;
  /** Descripción para lectores de pantalla. */
  readonly alt: string;
}
