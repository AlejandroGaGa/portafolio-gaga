import type { Hobby } from '@/core/interfaces/hobby.interface';
import type { ValueStatement } from '@/core/interfaces/value-statement.interface';

/**
 * Sección personal: quién soy fuera del trabajo.
 */
export interface About {
  /** Presentación personal en primera persona. */
  readonly intro: string;
  readonly hobbies: readonly Hobby[];
  /** Cómo trabajo: principios que me definen. */
  readonly values: readonly ValueStatement[];
  /** Lo que estoy aprendiendo o mi siguiente meta. */
  readonly nextGoal: string;
}
