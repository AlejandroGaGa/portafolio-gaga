import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

/**
 * Props de {@link GlassCard}.
 */
interface GlassCardProps {
  readonly children: ReactNode;
  readonly className?: string;
  /** Superficie opaca al 80 % para bloques de lectura larga. */
  readonly strong?: boolean;
}

/**
 * Superficie de vidrio esmerilado reutilizable.
 */
export function GlassCard({ children, className, strong = false }: GlassCardProps): ReactNode {
  return (
    <div className={cn('glass rounded-3xl p-6', strong && 'glass-strong', className)}>
      {children}
    </div>
  );
}
