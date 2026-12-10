import Image from '@/shared/components/skeleton-image';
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
}

/**
 * Insignia del cliente final en capítulos de consultoría: logo pequeño y nombre.
 */
export function ClientBadge({ client, className }: ClientBadgeProps): ReactNode {
  const t = useTranslations('common');

  return (
    <span
      className={cn(
        'text-ink-soft bg-surface/80 inline-flex items-center gap-2 rounded-full py-1 pr-3 pl-1 text-xs font-medium shadow-sm',
        className,
      )}
    >
      <span className="relative size-6 overflow-hidden rounded-full">
        <Image src={client.logoSrc} alt="" fill sizes="24px" className="object-cover" />
      </span>
      {t('client', { client: client.name })}
    </span>
  );
}
