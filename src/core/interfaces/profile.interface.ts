import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';
import type { ProfilePhotoSources } from '@/core/interfaces/profile-photo-sources.interface';

/**
 * Datos personales del autor mostrados en la portada y el encabezado.
 */
export interface Profile {
  /** Nombre completo; se usa como texto alternativo de la foto. */
  readonly fullName: string;
  /** Iniciales del monograma del encabezado (`A.S.`). */
  readonly initials: string;
  /** Cargo actual mostrado sobre el titular. */
  readonly headline: string;
  /** Correo de contacto. */
  readonly email: string;
  /** URL completa del perfil de LinkedIn. */
  readonly linkedinUrl: string;
  /** URL completa del perfil de GitHub. */
  readonly githubUrl: string;
  /** Rutas de la foto en `/public`; si falta se muestra un espacio reservado. */
  readonly photo?: ProfilePhotoSources;
  /** Fotos extra del carrusel de la portada, después del retrato principal. */
  readonly gallery?: readonly HobbyMedia[];
}
