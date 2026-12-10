'use client';

import { useTranslations } from 'next-intl';
import { useState, type ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

/**
 * En móvil y tableta recorta un bloque largo con un degradado y un botón "Leer más";
 * en escritorio (lg) siempre se ve completo.
 */
export function ShowMore({
  children,
  collapsedClass = 'max-h-56',
}: {
  readonly children: ReactNode;
  /** Altura visible mientras está recortado (clase de Tailwind). */
  readonly collapsedClass?: string;
}): ReactNode {
  const t = useTranslations('common');
  const [isOpen, setOpen] = useState(false);

  return (
    <div className="relative">
      <div
        className={cn(
          'overflow-hidden transition-[max-height] duration-700 ease-in-out lg:max-h-none',
          isOpen ? 'max-h-[400rem]' : collapsedClass,
        )}
      >
        {children}
      </div>
      {!isOpen && (
        <div className="from-cream pointer-events-none absolute inset-x-0 bottom-11 h-20 bg-gradient-to-t to-transparent lg:hidden" />
      )}
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => {
          setOpen((value) => !value);
        }}
        className="border-ink/15 lefty:ml-0 bg-surface/70 mt-3 ml-auto flex min-h-10 items-center rounded-full border px-4 text-sm font-medium lg:hidden"
      >
        {isOpen ? t('showLess') : t('showMore')}
      </button>
    </div>
  );
}
