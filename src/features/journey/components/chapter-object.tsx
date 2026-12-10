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
  /** Modo carátula: logo más chico y arriba, para dejar espacio al texto del pie. */
  readonly asCover?: boolean;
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
  asCover = false,
}: ChapterObjectProps): ReactNode {
  return (
    <motion.div
      {...(shared ? { layoutId: chapterObjectLayoutId(chapter.slug) } : {})}
      transition={{ type: 'spring', stiffness: 260, damping: 32 }}
      className={cn(
        '@container relative grid aspect-square place-items-center overflow-hidden transition-[filter] duration-700',
        asCover
          ? 'rounded-none [mask-image:linear-gradient(to_bottom,#000_65%,transparent)]'
          : 'rounded-[22%] shadow-[0_40px_80px_-30px_rgb(29_26_22/0.45)]',
        isActive ? 'grayscale-0' : 'grayscale',
        className,
      )}
      style={{
        ...(asCover ? { borderRadius: 0 } : {}),
        backgroundColor: chapter.brand.color,
        backgroundImage:
          'radial-gradient(120% 90% at 20% 0%, rgb(255 255 255 / 0.35), transparent 55%), linear-gradient(160deg, transparent 40%, rgb(0 0 0 / 0.18))',
      }}
      aria-hidden="true"
    >
      {chapter.brand.effect === 'ai' && <AiAura />}
      {chapter.brand.effect === 'game' && <GameCover />}
      {chapter.brand.effect === undefined &&
        (asCover ? (
          <>
            {/* Copia difuminada al fondo: rellena la carátula con los colores del logo. */}
            <span aria-hidden="true" className="absolute inset-0 scale-150 opacity-80 blur-2xl">
              <CompanyLogo brand={chapter.brand} sizes="64px" />
            </span>
            {/* Logo con bordes desvanecidos para que no se note el corte de la imagen. */}
            <span className="cover-fade absolute inset-0">
              <CompanyLogo brand={chapter.brand} sizes="(min-width: 1024px) 22vw, 70vw" />
            </span>
          </>
        ) : (
          <CompanyLogo brand={chapter.brand} sizes="(min-width: 1024px) 45vw, 50vw" />
        ))}
      <span className="ring-surface/30 pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset" />
    </motion.div>
  );
}

/**
 * Portada del capítulo de IA: Milo sobre un aura de colores que gira, con una chispa que
 * respira, en lugar de un logo de empresa.
 */
function AiAura(): ReactNode {
  return (
    <>
      <span className="ai-aura absolute -inset-1/4 blur-2xl" />
      <span className="ai-aura ai-aura--reverse absolute -inset-1/3 opacity-70 mix-blend-screen blur-3xl" />
      <span className="absolute inset-[18%] rounded-full bg-[#141210]/40 blur-xl" />
      <img
        src="/images/milo/milo.webp"
        alt=""
        draggable={false}
        className="ai-milo relative h-[64%] w-auto drop-shadow-[0_12px_24px_rgb(0_0_0/0.35)]"
      />
      <svg
        viewBox="0 0 24 24"
        className="ai-sparkle absolute top-[12%] right-[14%] size-[16cqw] text-white"
        aria-hidden="true"
      >
        <path
          d="M12 1.5c.6 4.9 2.6 7.9 7.5 8.6v.6c-4.9.7-6.9 3.7-7.5 8.6h-.6C10.8 14.4 8.8 11.4 3.9 10.7v-.6c4.9-.7 6.9-3.7 7.5-8.6z"
          className="fill-current"
        />
      </svg>
    </>
  );
}

/**
 * Portada del capítulo del reto: capas de infraestructura apiladas que flotan sobre una
 * cuadrícula, como un tablero de arquitectura.
 */
function GameCover(): ReactNode {
  const layers = ['#e6d7bf', '#c8aa7f', '#a7855a', '#7d6243'];
  return (
    <>
      <span className="game-grid absolute inset-0 opacity-40" />
      <svg viewBox="0 0 100 100" className="game-stack relative h-[62%] w-auto" aria-hidden="true">
        {layers.map((color, index) => {
          const y = 22 + index * 14;
          return (
            <g
              key={color}
              className="game-layer"
              style={{ animationDelay: `${String(index * 0.15)}s` }}
            >
              <path
                d={`M50 ${String(y)} L82 ${String(y + 10)} L50 ${String(y + 20)} L18 ${String(y + 10)} Z`}
                fill={color}
              />
              <path
                d={`M18 ${String(y + 10)} L50 ${String(y + 20)} L50 ${String(y + 24)} L18 ${String(y + 14)} Z`}
                fill={color}
                opacity="0.7"
              />
              <path
                d={`M82 ${String(y + 10)} L50 ${String(y + 20)} L50 ${String(y + 24)} L82 ${String(y + 14)} Z`}
                fill={color}
                opacity="0.5"
              />
            </g>
          );
        })}
      </svg>
    </>
  );
}
