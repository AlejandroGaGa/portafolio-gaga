import type { Locale } from '@/core/enums/locale.enum';

/**
 * Valor con una variante por idioma.
 *
 * @remarks
 * Al ser `Record`, agregar un idioma al enum obliga a traducir todo el contenido.
 */
export type Localized<T> = Readonly<Record<Locale, T>>;
