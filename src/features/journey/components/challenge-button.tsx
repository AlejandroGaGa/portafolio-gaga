'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { challengeActions } from '@/features/journey/challenge-store';
import { cn } from '@/shared/utils/cn';

/**
 * Botón "El reto más fuerte" debajo de cada empresa en el inicio.
 */
export function ChallengeButton({
  slug,
  className,
}: {
  readonly slug: string;
  readonly className?: string;
}): ReactNode {
  const t = useTranslations('challenge');
  return (
    <button
      type="button"
      onClick={() => {
        challengeActions.open(slug);
      }}
      className={cn(
        'border-ink/20 hover:border-ink hover:bg-ink hover:text-cream text-ink group inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition',
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-4 fill-none stroke-current stroke-2"
        aria-hidden="true"
      >
        <path d="M13 2 4 14h7l-1 8 9-12h-7z" strokeLinejoin="round" />
      </svg>
      {t('button')}
    </button>
  );
}
