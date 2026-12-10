import Image from '@/shared/components/loading-image';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ChapterClient } from '@/core/interfaces/chapter-client.interface';
import { cn } from '@/shared/utils/cn';

/**
 * Props de {@link ClientBadge}.
 */
interface ClientBadgeProps {
  readonly client: ChapterClient;
  readonly className?: string;
  /** Versión clara para fondos oscuros. */
  readonly onDark?: boolean;
}

/**
 * Insignia del cliente final en capítulos de consultoría: logo pequeño y nombre.
 */
export function ClientBadge({ client, className, onDark = false }: ClientBadgeProps): ReactNode {
  const t = useTranslations('common');

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full pl-1 font-medium',
        onDark
          ? 'bg-white/15 py-0.5 pr-2.5 text-[11px] text-white backdrop-blur-sm'
          : 'text-ink-soft bg-surface/80 py-1 pr-3 text-xs shadow-sm',
        className,
      )}
    >
      <span className={cn('relative overflow-hidden rounded-full', onDark ? 'size-5' : 'size-6')}>
        <Image src={client.logoSrc} alt="" fill sizes="24px" className="object-cover" />
      </span>
      {t('client', { client: client.name })}
    </span>
  );
}
