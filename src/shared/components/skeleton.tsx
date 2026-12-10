import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

/** Bloque de skeleton con la medida que se le indique por clases. */
export function Skeleton({ className }: { readonly className?: string }): ReactNode {
  return <span aria-hidden="true" className={cn('skeleton block rounded-xl', className)} />;
}
