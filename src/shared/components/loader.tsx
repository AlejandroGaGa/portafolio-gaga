import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

/**
 * Loader circular en los tonos del tema. Por defecto se centra sobre su contenedor
 * (el contenedor debe ser `relative`).
 */
export function Loader({
  className,
  label,
  isOverlay = true,
}: {
  readonly className?: string | undefined;
  /** Texto para lectores de pantalla; si se omite, el loader es decorativo. */
  readonly label?: string;
  readonly isOverlay?: boolean;
}): ReactNode {
  return (
    <span
      role={label ? 'status' : undefined}
      aria-hidden={label ? undefined : true}
      className={cn(
        'text-ink',
        isOverlay && 'pointer-events-none absolute inset-0 grid place-items-center',
        className,
      )}
    >
      <span className="loader-ring block size-7" />
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
