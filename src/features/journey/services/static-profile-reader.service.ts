import type { Locale } from '@/core/enums/locale.enum';
import type { Profile } from '@/core/interfaces/profile.interface';
import type { ProfileReader } from '@/core/interfaces/profile-reader.interface';
import type { Localized } from '@/core/types/localized.type';

/**
 * Implementación de {@link ProfileReader} sobre datos tipados en el repositorio.
 */
export class StaticProfileReader implements ProfileReader {
  /**
   * @param profile - Perfil de origen en todos los idiomas.
   */
  public constructor(private readonly profile: Localized<Profile>) {}

  /** {@inheritDoc ProfileReader.get} */
  public get(locale: Locale): Promise<Profile> {
    return Promise.resolve(this.profile[locale]);
  }
}
