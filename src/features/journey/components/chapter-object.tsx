'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { CompanyLogo } from '@/shared/components/company-logo';
import { cn } from '@/shared/utils/cn';

/**
 * Props de {@link ChapterObject}.
 */
interface ChapterObjectProps {
  readonly chapter: Chapter;
  /** Con color de marca; en escala de grises si es `false`. */
  readonly isActive: boolean;
  readonly className?: string;
  /**
   * Comparte `layoutId` con la galería para que el logo "viaje" al abrir y cerrar.
   * Se desactiva al navegar entre capítulos dentro del detalle.
   */
  readonly shared?: boolean;
}

/**
 * Identificador de la transición compartida entre la galería y el detalle.
 */
export function chapterObjectLayoutId(slug: string): string {
  return `chapter-object-${slug}`;
}

/**
 * Logo de la empresa como objeto flotante: la pieza protagonista de la galería y el detalle.
 *
 * @remarks
 * Comparte `layoutId` entre vistas, así el logo "viaja" de la galería al detalle.
 * Sin logo, pinta un monograma sobre el color de marca.
 */
export function ChapterObject({
  chapter,
  isActive,
  className,
  shared = true,
}: ChapterObjectProps): ReactNode {
  return (
    <motion.div
      {...(shared ? { layoutId: chapterObjectLayoutId(chapter.slug) } : {})}
      transition={{ type: 'spring', stiffness: 260, damping: 32 }}
      className={cn(
        '@container relative grid aspect-square place-items-center overflow-hidden rounded-[22%] shadow-[0_40px_80px_-30px_rgb(29_26_22/0.45)] transition-[filter] duration-700',
        isActive ? 'grayscale-0' : 'grayscale',
        className,
      )}
      style={{
        backgroundColor: chapter.brand.color,
        backgroundImage:
          'radial-gradient(120% 90% at 20% 0%, rgb(255 255 255 / 0.35), transparent 55%), linear-gradient(160deg, transparent 40%, rgb(0 0 0 / 0.18))',
      }}
      aria-hidden="true"
    >
      <CompanyLogo brand={chapter.brand} sizes="(min-width: 1024px) 45vw, 50vw" />
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/30 ring-inset" />
    </motion.div>
  );
}
