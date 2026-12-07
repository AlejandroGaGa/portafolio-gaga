import type { ReactNode } from 'react';

/**
 * Icono de "ampliar" (cuatro esquinas hacia afuera).
 */
export function ExpandIcon({ className = 'size-5' }: { readonly className?: string }): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} fill-none stroke-current stroke-2`}
      aria-hidden="true"
    >
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  );
}
