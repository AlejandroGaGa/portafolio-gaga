import type { HobbyIcon } from '@/core/enums/hobby-icon.enum';
import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';
import type { TiktokProfile } from '@/core/interfaces/tiktok-profile.interface';

/**
 * Pasatiempo o actividad personal.
 */
export interface Hobby {
  /** Identificador estable (clave de lista). */
  readonly id: string;
  readonly title: string;
  /** Una o dos frases en primera persona. */
  readonly description: string;
  /** Ícono que acompaña al título. */
  readonly icon: HobbyIcon;
  /** Fotos y videos del pasatiempo. */
  readonly media?: readonly HobbyMedia[];
  /** Perfil de TikTok con videos incrustados. */
  readonly tiktok?: TiktokProfile;
}
