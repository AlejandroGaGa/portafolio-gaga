import Image from '@/shared/components/skeleton-image';
import type { ReactNode } from 'react';
import type { ChapterBrand } from '@/core/interfaces/chapter-brand.interface';

/**
 * Props de {@link CompanyLogo}.
 */
interface CompanyLogoProps {
  readonly brand: ChapterBrand;
  /** Valor `sizes` de `next/image` según el tamaño en pantalla. */
  readonly sizes: string;
}

/**
 * Logo de una empresa que llena su contenedor; sin logo, pinta su monograma.
 *
 * @remarks
 * Decorativo (`alt=""`): el nombre de la empresa siempre aparece como texto junto al logo.
 * El contenedor define tamaño, forma y escala de grises.
 */
export function CompanyLogo({ brand, sizes }: CompanyLogoProps): ReactNode {
  if (brand.logoSrc === undefined) {
    return (
      <span className="font-display text-[clamp(1rem,32cqw,9rem)] leading-none font-semibold text-white/95">
        {brand.monogram}
      </span>
    );
  }

  return <Image src={brand.logoSrc} alt="" fill sizes={sizes} className="object-cover" />;
}
