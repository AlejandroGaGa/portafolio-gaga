import type { ReactNode } from 'react';

/**
 * Etiqueta pequeña en versalitas que encabeza cada sección del capítulo.
 */
export function SectionLabel({ children }: { readonly children: ReactNode }): ReactNode {
  return <p className="eyebrow mb-4">{children}</p>;
}
