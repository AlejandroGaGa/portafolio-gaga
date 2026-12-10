import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

/** Aclaración corta del capítulo (por ejemplo, "Proyecto de consultoría"). */
export function ChapterTag({
  tag,
  className,
  onDark = false,
}: {
  readonly tag?: string | undefined;
  readonly className?: string;
  readonly onDark?: boolean;
}): ReactNode {
  if (!tag) return null;
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border py-0.5',
        onDark
          ? 'border-white/35 px-2 text-[11px] text-white/90'
          : 'border-beige-deep/60 text-ink-soft px-2.5 text-xs',
        className,
      )}
    >
      {tag}
    </span>
  );
}
