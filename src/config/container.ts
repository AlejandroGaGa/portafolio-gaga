import { CHAPTERS } from '@/content/chapters/chapter-list';
import { PROFILE } from '@/content/profile';
import type { ChapterReader } from '@/core/interfaces/chapter-reader.interface';
import type { ProfileReader } from '@/core/interfaces/profile-reader.interface';
import { StaticChapterReader } from '@/features/journey/services/static-chapter-reader.service';
import { StaticProfileReader } from '@/features/journey/services/static-profile-reader.service';

/**
 * Composition root: único lugar que conoce las implementaciones concretas.
 *
 * @remarks
 * Para cambiar la fuente de datos (MDX, CMS) solo se modifican estas líneas.
 */
export const chapterReader: ChapterReader = new StaticChapterReader(CHAPTERS);

/** Lector del perfil del autor. */
export const profileReader: ProfileReader = new StaticProfileReader(PROFILE);
