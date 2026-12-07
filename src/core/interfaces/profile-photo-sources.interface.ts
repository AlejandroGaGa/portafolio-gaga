/**
 * Recortes de la foto de perfil para cada formato.
 */
export interface ProfilePhotoSources {
  /** Retrato vertical 4:5 para la portada de escritorio. */
  readonly portrait: string;
  /** Recorte cuadrado del rostro para avatares y círculos pequeños. */
  readonly avatar: string;
}
