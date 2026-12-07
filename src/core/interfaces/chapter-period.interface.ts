import type { YearMonth } from '@/core/interfaces/year-month.interface';

/**
 * Periodo de permanencia en una empresa.
 */
export interface ChapterPeriod {
  /** Mes de ingreso. */
  readonly start: YearMonth;
  /** Mes de salida; `null` si es el puesto actual. */
  readonly end: YearMonth | null;
}
