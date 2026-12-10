import type { ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';

/**
 * Props de {@link ImpactStatement}.
 */
interface ImpactStatementProps {
  readonly chapter: Chapter;
  readonly className?: string;
}

/**
 * Resultado principal del capítulo en una frase, destacado con el color de la empresa.
 */
export function ImpactStatement({ chapter, className }: ImpactStatementProps): ReactNode {
  return (
    <p
      className={`font-display text-ink border-l-2 pl-5 text-2xl leading-[1.25] font-light tracking-tight text-pretty md:text-3xl ${className ?? ''}`}
      style={{ borderColor: 'var(--color-beige-deep)' }}
    >
      {chapter.impact}
    </p>
  );
}
