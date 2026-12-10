/**
 * Entrada escalonada al aparecer en pantalla: cada elemento sube y se aclara un poco
 * después del anterior. Se reproduce una sola vez.
 */
export interface StaggerProps {
  readonly initial: { readonly opacity: number; readonly y: number };
  readonly whileInView: { readonly opacity: number; readonly y: number };
  readonly viewport: { readonly once: boolean; readonly margin: string };
  readonly transition: {
    readonly duration: number;
    readonly delay: number;
    readonly ease: readonly [number, number, number, number];
  };
}

export function staggerItem(index: number, step = 0.07): StaggerProps {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -8% 0px' },
    transition: { duration: 0.5, delay: Math.min(index * step, 0.6), ease: [0.22, 1, 0.36, 1] },
  };
}
