import type { ReactNode } from 'react';
import { Skeleton } from '@/shared/components/skeleton';

/**
 * Skeleton de la portada: barra, foto, titular, texto y botones con sus medidas reales.
 */
export default function Loading(): ReactNode {
  return (
    <div role="status" aria-busy="true" className="bg-cream min-h-dvh">
      <div className="mx-3 mt-3 flex h-14 items-center justify-between rounded-2xl px-4 md:mx-6">
        <Skeleton className="h-5 w-14" />
        <Skeleton className="hidden h-4 w-56 md:block" />
        <div className="flex gap-2">
          <Skeleton className="size-9 rounded-full" />
          <Skeleton className="size-9" />
          <Skeleton className="size-9" />
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl content-center gap-8 px-6 pt-16 pb-20 sm:px-8 md:grid-cols-[minmax(0,1fr)_15rem] md:items-center md:gap-10 md:px-12 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex justify-center md:order-last">
          <Skeleton className="aspect-square w-36 rounded-full sm:w-40 md:aspect-[4/5] md:w-full md:rounded-[2rem]" />
        </div>
        <div className="flex flex-col gap-4">
          <Skeleton className="h-3 w-56" />
          <Skeleton className="h-10 w-full max-w-xl md:h-14" />
          <Skeleton className="h-10 w-4/5 max-w-lg md:h-14" />
          <Skeleton className="h-10 w-3/5 max-w-md md:h-14" />
          <div className="mt-3 flex flex-col gap-2">
            <Skeleton className="h-4 w-full max-w-lg" />
            <Skeleton className="h-4 w-11/12 max-w-md" />
            <Skeleton className="h-4 w-2/3 max-w-sm" />
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Skeleton className="h-12 w-full rounded-full sm:w-52" />
            <Skeleton className="h-12 w-full rounded-full sm:w-40" />
          </div>
        </div>
      </div>
      <span className="sr-only">Cargando…</span>
    </div>
  );
}
