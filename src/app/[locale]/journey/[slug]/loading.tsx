import type { ReactNode } from 'react';
import { Loader } from '@/shared/components/loader';

/** Pantalla de carga: un loader centrado mientras llega la página. */
export default function Loading(): ReactNode {
  return (
    <div aria-busy="true" className="bg-cream fixed inset-0 z-50 grid min-h-dvh place-items-center">
      <Loader label="Cargando…" />
    </div>
  );
}
