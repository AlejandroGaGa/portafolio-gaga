import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

/** Aclaración corta del capítulo (por ejemplo, "Proyecto de consultoría"). */
export function ChapterTag({
  tag,
  className,
}: {
  readonly tag?: string | undefined;
  readonly className?: string;
}): ReactNode {
  if (!tag) return null;
  return (
    <span
      className={cn(
        'border-beige-deep/60 text-ink-soft inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs',
        className,
      )}
    >
      {tag}
    </span>
  );
}
