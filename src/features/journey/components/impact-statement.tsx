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
      className={`font-display text-ink border-l-[3px] pl-4 text-xl leading-snug text-pretty md:text-2xl ${className ?? ''}`}
      style={{ borderColor: 'var(--color-beige-deep)' }}
    >
      {chapter.impact}
    </p>
  );
}
