import type { ReactNode } from 'react';
import { Skeleton } from '@/shared/components/skeleton';

/** Skeleton del CV: hoja A4 con su columna beige y la experiencia. */
export default function Loading(): ReactNode {
  return (
    <div role="status" aria-busy="true" className="bg-cream min-h-dvh py-8">
      <div className="mx-auto grid w-[210mm] max-w-full grid-cols-[66mm_1fr] bg-white shadow-2xl">
        <div className="bg-beige/70 flex flex-col gap-5 px-7 py-9">
          <Skeleton className="size-28 rounded-full" />
          {[0, 1, 2, 3].map((key) => (
            <div key={key} className="flex flex-col gap-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-6 w-full" />
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4 px-9 py-9">
          <Skeleton className="h-3 w-40" />
          <Skeleton className="h-10 w-4/5" />
          <Skeleton className="h-16 w-full" />
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-24 w-full" />
          ))}
        </div>
      </div>
      <span className="sr-only">Cargando…</span>
    </div>
  );
}
