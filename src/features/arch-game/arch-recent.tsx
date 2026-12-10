import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

export interface PlayEntry {
  readonly name: string;
  readonly won: boolean;
  readonly cost: number;
  readonly efficiency: number;
  readonly at: number;
}

/** Tabla de los últimos 3 intentos: nombre, eficiencia y costo. */
export function RecentPlayers({
  title,
  empty,
  down,
  plays,
  numberLocale,
  perMonth,
}: {
  readonly title: string;
  readonly empty: string;
  readonly down: string;
  readonly plays: readonly PlayEntry[];
  readonly numberLocale: string;
  readonly perMonth: string;
}): ReactNode {
  return (
    <div className="border-ink/15 bg-surface/60 mt-6 rounded-3xl border p-5">
      <p className="text-ink-soft text-xs font-semibold tracking-[0.18em] uppercase">{title}</p>
      {plays.length === 0 ? (
        <p className="text-ink-soft mt-3 text-sm">{empty}</p>
      ) : (
        <ol className="mt-3 grid gap-2">
          {plays.map((play, index) => (
            <li
              key={`${String(play.at)}-${String(index)}`}
              className="flex items-center gap-3 text-sm"
            >
              <span className="text-ink-soft w-4 tabular-nums">{index + 1}</span>
              <span className="min-w-0 flex-1 truncate font-semibold">{play.name}</span>
              <span className="text-ink-soft hidden tabular-nums sm:inline">
                {play.won ? `USD ${play.cost.toLocaleString(numberLocale)}${perMonth}` : down}
              </span>
              <span
                className={cn(
                  'w-14 rounded-full px-2 py-0.5 text-center text-xs font-semibold text-white tabular-nums',
                )}
                style={{
                  backgroundColor: `hsl(${String(Math.round(play.efficiency * 1.2))} 55% 42%)`,
                }}
              >
                {play.efficiency} %
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
