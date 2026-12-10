import type { ReactNode } from 'react';
import { Skeleton } from '@/shared/components/skeleton';

/**
 * Skeleton del detalle de un capítulo: logo, título, impacto, logros y tecnologías.
 */
export default function Loading(): ReactNode {
  return (
    <div role="status" aria-busy="true" className="bg-cream min-h-dvh">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 pt-12 sm:px-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12 md:px-[6vw] md:pt-24">
        <div className="flex flex-col gap-7">
          <div className="flex items-center gap-4">
            <Skeleton className="size-16 shrink-0 rounded-2xl md:hidden" />
            <div className="flex flex-1 flex-col gap-3">
              <Skeleton className="h-10 w-4/5 md:h-14" />
              <Skeleton className="h-4 w-3/5" />
            </div>
          </div>
          <div className="flex flex-col gap-2 border-l-2 border-transparent pl-5">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-11/12" />
            <Skeleton className="h-6 w-2/3" />
          </div>
          <Skeleton className="h-3 w-24" />
          <div className="grid gap-7 sm:grid-cols-2">
            {[0, 1].map((key) => (
              <div key={key} className="flex flex-col gap-2">
                <Skeleton className="h-10 w-28" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {['w-16', 'w-20', 'w-14', 'w-24', 'w-18', 'w-12'].map((width) => (
              <Skeleton key={width} className={`h-8 rounded-full ${width}`} />
            ))}
          </div>
        </div>
        <Skeleton className="mx-auto hidden aspect-square w-[min(100%,44dvh)] rounded-[22%] md:block" />
      </div>
      <span className="sr-only">Cargando…</span>
    </div>
  );
}
