'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { ArchGameCopy } from '@/content/arch-game';
import { efficiency } from '@/features/arch-game/arch-game-logic';
import { EfficiencyBar } from '@/features/arch-game/arch-controls';
import { ArchPainting } from '@/features/arch-game/arch-painting';
import type { Comparison, Outcome } from '@/features/arch-game/use-arch-game';
import { cn } from '@/shared/utils/cn';

const fill = (text: string, values: Readonly<Record<string, string>>): string =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '');

/** Resultado del despliegue: metas, barra de eficiencia, comparación y el dibujo final. */
export function ArchResult({
  copy,
  outcome,
  won,
  comparison,
  numberLocale,
  onOpenChapter,
  onReset,
}: {
  readonly copy: ArchGameCopy;
  readonly outcome: Outcome;
  readonly won: boolean;
  readonly comparison: Comparison;
  readonly numberLocale: string;
  readonly onOpenChapter: (slug: string) => void;
  readonly onReset: () => void;
}): ReactNode {
  const n = (value: number): string => value.toLocaleString(numberLocale);
  let comparisonText: string | null = null;
  if (comparison?.kind === 'perfect') comparisonText = copy.perfect;
  else if (comparison?.kind === 'tied') comparisonText = copy.tiedLast;
  else if (comparison?.kind === 'beat')
    comparisonText = fill(copy.beatLast, { diff: n(comparison.diff) });
  else if (comparison?.kind === 'lost')
    comparisonText = fill(copy.lostToLast, { diff: n(comparison.diff) });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      aria-live="polite"
      className="mt-8 grid gap-6"
    >
      <div
        className={cn(
          'rounded-3xl p-6 sm:p-8',
          won ? 'border-ink/15 bg-surface border' : 'border-2 border-[#d64541]/40 bg-[#d64541]/5',
        )}
      >
        <p className="text-xl font-semibold">{won ? copy.winTitle : copy.downTitle}</p>
        {won ? (
          <p className="text-ink-soft mt-2">
            {fill(copy.yourCost, { cost: n(outcome.goals.cost) })}
          </p>
        ) : (
          <ul className="mt-3 grid gap-1.5 text-sm">
            {[outcome.goals.siteUp, outcome.goals.ordersSafe, outcome.goals.inBudget].map(
              (ok, index) =>
                ok ? null : <li key={copy.goalFailed[index]}>❌ {copy.goalFailed[index]}</li>,
            )}
          </ul>
        )}
        <div className="mt-6">
          <EfficiencyBar label={copy.efficiency} value={won ? efficiency(outcome.goals.cost) : 0} />
        </div>
        {comparisonText && <p className="mt-4 text-sm font-medium">{comparisonText}</p>}
      </div>
      {won && (
        <>
          <ArchPainting config={outcome.config} copy={copy} />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="text-ink-soft flex-1 text-sm leading-relaxed">{copy.winText}</p>
            <button
              type="button"
              onClick={() => {
                onOpenChapter('b-life');
              }}
              className="bg-ink text-cream min-h-11 shrink-0 rounded-full px-5 text-sm font-medium"
            >
              {copy.winLink}
            </button>
            <button
              type="button"
              onClick={onReset}
              className="border-ink/20 min-h-11 shrink-0 rounded-full border px-5 text-sm font-medium"
            >
              {copy.reset}
            </button>
          </div>
        </>
      )}
    </motion.div>
  );
}
