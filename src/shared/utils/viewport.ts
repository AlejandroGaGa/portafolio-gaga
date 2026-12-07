/** Media query del layout de escritorio (coincide con el breakpoint `lg` de Tailwind). */
export const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';

/**
 * Indica si la ventana actual usa el layout de escritorio.
 *
 * @remarks
 * Solo debe llamarse en el navegador (eventos o efectos), nunca durante el render.
 */
export function isDesktopViewport(): boolean {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}
