/**
 * Une clases CSS ignorando valores vacíos o falsos.
 *
 * @param classes - Clases o valores condicionales.
 * @returns Cadena de clases separadas por espacio.
 */
export function cn(...classes: readonly (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
