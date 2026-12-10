'use client';

import type { ReactNode } from 'react';

/** Barra de rojo a verde según la eficiencia (0 a 1). */
export function EfficiencyBar({
  label,
  value,
}: {
  readonly label: string;
  readonly value: number;
}): ReactNode {
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span>{label}</span>
        <span className="font-semibold tabular-nums">{Math.round(value * 100)} %</span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(value * 100)}
        className="mt-2 h-3 overflow-hidden rounded-full bg-[linear-gradient(90deg,#d64541,#e8a33d,#3fae5c)]"
      >
        <div
          className="bg-beige ml-auto h-full transition-[width] duration-1000 ease-out"
          style={{ width: `${String(100 - value * 100)}%` }}
        />
      </div>
    </div>
  );
}
