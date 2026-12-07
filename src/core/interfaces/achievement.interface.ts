/**
 * Logro del capítulo, escrito como una frase directa.
 */
export interface Achievement {
  /** Cifra destacada al inicio de la frase (`"−75 %"`, `"De 7 a 3"`), si la hay. */
  readonly metric?: string;
  /** Frase del logro; si hay cifra, la continúa ("en la factura mensual de AWS…"). */
  readonly description: string;
}
