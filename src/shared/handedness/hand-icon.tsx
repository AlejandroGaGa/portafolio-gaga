import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

/**
 * Celular con el pulgar apoyado de un lado; `mirrored` lo dibuja para la mano izquierda.
 */
export function HandIcon({
  mirrored = false,
  className,
}: {
  readonly mirrored?: boolean;
  readonly className?: string;
}): ReactNode {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={cn(mirrored && '-scale-x-100', className)}
    >
      <rect
        x="12"
        y="4"
        width="20"
        height="36"
        rx="4.5"
        className="fill-none stroke-current stroke-2"
      />
      <path d="M19 35h6" className="stroke-current stroke-2" strokeLinecap="round" />
      {/* Palma y pulgar del lado derecho */}
      <path
        d="M44 47V30c0-3-2-5-5-5-2 0-3 1-4 2l-6 7c-1.5 1.7-1 4 .8 4.8 1.4.6 3 .2 4-1l2-2.4V47z"
        className="fill-beige-deep"
      />
    </svg>
  );
}
