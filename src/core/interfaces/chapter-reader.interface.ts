import type { Locale } from '@/core/enums/locale.enum';
import type { Chapter } from '@/core/interfaces/chapter.interface';

/**
 * Contrato de solo lectura para obtener capítulos.
 * Los componentes dependen de esta abstracción, no de la fuente de datos.
 */
export interface ChapterReader {
  /** Devuelve todos los capítulos, en el idioma indicado, ordenados cronológicamente. */
  getAll(locale: Locale): Promise<readonly Chapter[]>;
  /** Devuelve el capítulo con ese slug en el idioma indicado, o `undefined` si no existe. */
  getBySlug(slug: string, locale: Locale): Promise<Chapter | undefined>;
}
