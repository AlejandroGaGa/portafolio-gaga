import type { Locale } from '@/core/enums/locale.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { ChapterReader } from '@/core/interfaces/chapter-reader.interface';
import type { Localized } from '@/core/types/localized.type';
import { yearMonthIndex } from '@/shared/utils/format-period';

/**
 * Implementación de {@link ChapterReader} sobre datos tipados en el repositorio.
 *
 * @remarks
 * Es intercambiable por una lectura de MDX o de un CMS sin tocar componentes.
 */
export class StaticChapterReader implements ChapterReader {
  /**
   * @param chapters - Capítulos de origen en todos los idiomas.
   */
  public constructor(private readonly chapters: readonly Localized<Chapter>[]) {}

  /** {@inheritDoc ChapterReader.getAll} */
  public getAll(locale: Locale): Promise<readonly Chapter[]> {
    const sorted = this.chapters
      .map((chapter) => chapter[locale])
      .sort((a, b) => yearMonthIndex(a.period.start) - yearMonthIndex(b.period.start));
    return Promise.resolve(sorted);
  }

  /** {@inheritDoc ChapterReader.getBySlug} */
  public getBySlug(slug: string, locale: Locale): Promise<Chapter | undefined> {
    const match = this.chapters.find((chapter) => chapter[locale].slug === slug);
    return Promise.resolve(match?.[locale]);
  }
}
