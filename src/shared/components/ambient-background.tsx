import type { CSSProperties, ReactNode } from 'react';

/**
 * Props de {@link AmbientBackground}.
 */
interface AmbientBackgroundProps {
  /** Color de marca del capítulo activo. */
  readonly color: string;
}

/**
 * Manchas de color difuminadas fijas detrás del contenido.
 *
 * @remarks
 * El color se anima con `@property --brand-color`, así un capítulo se funde con el
 * siguiente sin capas extra de `backdrop-filter`.
 */
export function AmbientBackground({ color }: AmbientBackgroundProps): ReactNode {
  const style = { '--brand-color': color } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      style={style}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-[--brand-color] duration-[1400ms] ease-out"
    >
      {/* Identidad negro, blanco y beige: el color del capítulo solo tiñe levemente el beige. */}
      <div className="absolute -top-[20%] -left-[25%] size-[70vmax] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand-color)_10%,var(--color-beige)),transparent_65%)] opacity-80 blur-3xl" />
      <div className="absolute -right-[30%] -bottom-[25%] size-[65vmax] rounded-full bg-[radial-gradient(circle,var(--color-beige-deep),transparent_65%)] opacity-45 blur-3xl dark:opacity-20" />
      <div className="absolute top-[40%] left-[30%] size-[35vmax] rounded-full bg-[radial-gradient(circle,var(--color-surface),transparent_70%)] opacity-80 blur-2xl dark:opacity-0" />
    </div>
  );
}
