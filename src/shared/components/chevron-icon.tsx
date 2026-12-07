import type { ReactNode } from 'react';

/**
 * Props de {@link ChevronIcon}.
 */
interface ChevronIconProps {
  readonly direction: 'left' | 'right';
  readonly className?: string;
}

/**
 * Chevrón dibujado en SVG (decorativo), para no usar flechas como caracteres de texto.
 */
export function ChevronIcon({ direction, className = 'size-5' }: ChevronIconProps): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${className} fill-none stroke-current stroke-[1.75]`}
    >
      <path d={direction === 'left' ? 'M15 5 8 12l7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}
