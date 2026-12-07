import type { ReactNode } from 'react';

/**
 * Etiqueta pequeña en versalitas que encabeza cada sección del capítulo.
 */
export function SectionLabel({ children }: { readonly children: ReactNode }): ReactNode {
  return (
    <p className="text-ink-soft mb-3 text-xs font-semibold tracking-[0.2em] uppercase">
      {children}
    </p>
  );
}
