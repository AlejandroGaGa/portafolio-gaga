'use client';

import { useLocale } from 'next-intl';
import { useSyncExternalStore, type ReactNode } from 'react';
import { useMiloState } from '@/features/milo/milo-store';

/** Revisa el cambio de día una vez por minuto. */
const TICK_MS = 60_000;

function subscribe(onChange: () => void): () => void {
  const timer = window.setInterval(onChange, TICK_MS);
  return () => {
    window.clearInterval(timer);
  };
}

/** Día actual como texto estable (solo cambia cuando cambia la fecha). */
const today = (): string => new Date().toDateString();

/**
 * Fecha de hoy en la barra de navegación, calculada en el navegador del visitante:
 * nunca hay que actualizarla a mano.
 */
export function CurrentDate(): ReactNode {
  const locale = useLocale();
  const day = useSyncExternalStore(subscribe, today, () => null);
  /** Con Milo escondido en la barra, en móvil solo cabe el año. */
  const { home, music } = useMiloState();
  const isCrowded = home === 'nav' || music === 'playing' || music === 'paused';
  if (day === null) return null;
  const date = new Date(day);

  const long = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
  const short = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);

  return (
    <time
      dateTime={date.toISOString().slice(0, 10)}
      className="text-ink-soft text-xs font-medium tabular-nums first-letter:uppercase sm:text-sm"
    >
      <span className="sm:hidden">{isCrowded ? null : short}</span>
      <span className="hidden sm:inline">{long}</span>
    </time>
  );
}
