import type { Locale } from '@/core/enums/locale.enum';
import type { Profile } from '@/core/interfaces/profile.interface';

/**
 * Contrato de solo lectura para obtener el perfil del autor.
 */
export interface ProfileReader {
  /** Devuelve el perfil del autor en el idioma indicado. */
  get(locale: Locale): Promise<Profile>;
}
