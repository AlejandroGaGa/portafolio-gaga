import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { ChapterPeriod } from '@/core/interfaces/chapter-period.interface';
import type { YearMonth } from '@/core/interfaces/year-month.interface';

/**
 * Convierte un mes en texto corto según el idioma (`feb 2021`, `Feb 2021`).
 */
function formatYearMonth(value: YearMonth, locale: string): string {
  const date = new Date(Date.UTC(value.year, value.month - 1, 1));
  return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(date)
    .replace('.', '');
}

/**
 * Convierte un periodo en texto legible (`feb 2021 — nov 2024`, `jul 2025 — hoy`).
 *
 * @param period - Periodo de permanencia.
 * @param presentLabel - Texto traducido para el puesto actual ("hoy", "present").
 * @param locale - Idioma de la página, para los nombres de mes.
 */
export function formatPeriod(period: ChapterPeriod, presentLabel: string, locale: string): string {
  const end = period.end === null ? presentLabel : formatYearMonth(period.end, locale);
  return `${formatYearMonth(period.start, locale)} — ${end}`;
}

/**
 * Valor ordenable de un mes (año × 12 + mes).
 */
export function yearMonthIndex(value: YearMonth): number {
  return value.year * 12 + value.month;
}

/**
 * Texto de fechas de un capítulo; usa `periodLabel` si el capítulo lo define.
 */
export function chapterPeriodText(chapter: Chapter, presentLabel: string, locale: string): string {
  return chapter.periodLabel ?? formatPeriod(chapter.period, presentLabel, locale);
}
