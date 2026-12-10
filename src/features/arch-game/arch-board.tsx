'use client';

import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { ArchGameCopy } from '@/content/arch-game';
import { MAX_INSTANCES } from '@/features/arch-game/arch-game-logic';
import {
  LANES,
  type Board,
  type LaneId,
  type Service,
  type ServiceId,
} from '@/features/arch-game/arch-services';
import { ServiceIcon } from '@/features/arch-game/service-icon';
import { cn } from '@/shared/utils/cn';

/** Atributo que marca cada capa como zona para soltar. */
export const LANE_ATTRIBUTE = 'data-arch-lane';

export function laneTitle(copy: ArchGameCopy, lane: LaneId): string {
  const l = copy.layers;
  return {
    edge: l.edge[0],
    security: l.security[0],
    compute: l.compute[0],
    extras: l.extras,
    database: l.database[0],
    queue: l.queue[0],
  }[lane];
}

/**
 * Tablero de capas: cada capa recibe servicios arrastrados (escritorio) o se toca para
 * abrir el selector (celular y teclado).
 */
export function ArchBoard({
  copy,
  board,
  services,
  activeLane,
  onPick,
  onRemove,
  onInstances,
}: {
  readonly copy: ArchGameCopy;
  readonly board: Board;
  readonly services: readonly Service[];
  /** Capa resaltada mientras se arrastra un servicio que le corresponde. */
  readonly activeLane: LaneId | null;
  readonly onPick: (lane: LaneId) => void;
  readonly onRemove: (lane: LaneId, id: ServiceId) => void;
  readonly onInstances: (value: number) => void;
}): ReactNode {
  const byId = new Map(services.map((service) => [service.id, service]));
  const placed = (lane: LaneId): ServiceId[] => {
    if (lane === 'extras') return [...board.extras];
    const value = board[lane];
    return value ? [value] : [];
  };

  return (
    <ol className="grid content-start gap-2 self-start select-none">
      {LANES.map((lane, index) => {
        const items = placed(lane);
        const showInstances =
          lane === 'compute' && (board.compute === 'containers' || board.compute === 'spot');
        return (
          <li key={lane} className="relative">
            {index > 0 && (
              <span aria-hidden="true" className="bg-ink/15 absolute -top-2.5 left-7 h-2.5 w-px" />
            )}
            <div
              {...{ [LANE_ATTRIBUTE]: lane }}
              className={cn(
                'rounded-2xl border-2 px-3 py-2 transition-colors duration-200',
                activeLane === lane
                  ? 'border-ink bg-ink/5'
                  : items.length
                    ? 'border-ink/15 bg-surface'
                    : 'border-ink/20 border-dashed',
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-ink-soft text-[11px] font-semibold tracking-[0.18em] uppercase">
                  {laneTitle(copy, lane)}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onPick(lane);
                  }}
                  className="text-ink-soft hover:text-ink min-h-9 rounded-full px-3 text-xs font-medium underline-offset-4 hover:underline"
                >
                  {items.length ? '＋' : copy.tapToPick}
                </button>
              </div>
              <div className="mt-1 flex min-h-11 flex-wrap items-center gap-2">
                <AnimatePresence initial={false}>
                  {items.map((id) => {
                    const service = byId.get(id);
                    if (!service) return null;
                    return (
                      <motion.span
                        key={id}
                        layout
                        initial={{ opacity: 0, scale: 0.6, y: -12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                        className="bg-ink text-cream inline-flex items-center gap-2 rounded-xl py-1.5 pr-1.5 pl-1.5 text-sm font-medium"
                      >
                        <ServiceIcon id={id} solid className="size-7" />
                        {service.label}
                        <button
                          type="button"
                          aria-label={`${copy.removeLabel}: ${service.label}`}
                          onClick={() => {
                            onRemove(lane, id);
                          }}
                          className="grid size-8 place-items-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
                        >
                          ×
                        </button>
                      </motion.span>
                    );
                  })}
                </AnimatePresence>
                {items.length === 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onPick(lane);
                    }}
                    className="text-ink-soft min-h-11 flex-1 rounded-xl text-left text-sm"
                  >
                    <span className="hidden lg:inline">{copy.dropHere}</span>
                    <span className="lg:hidden">{copy.tapToPick}</span>
                  </button>
                )}
                {showInstances && (
                  <span className="ml-auto flex items-center gap-1.5">
                    <span className="text-ink-soft text-xs">{copy.layers.instances}</span>
                    <button
                      type="button"
                      aria-label={copy.fewer}
                      disabled={board.instances <= 1}
                      onClick={() => {
                        onInstances(board.instances - 1);
                      }}
                      className="border-ink/20 grid size-10 place-items-center rounded-full border disabled:opacity-30"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-semibold tabular-nums" aria-live="polite">
                      {board.instances}
                    </span>
                    <button
                      type="button"
                      aria-label={copy.more}
                      disabled={board.instances >= MAX_INSTANCES}
                      onClick={() => {
                        onInstances(board.instances + 1);
                      }}
                      className="border-ink/20 grid size-10 place-items-center rounded-full border disabled:opacity-30"
                    >
                      +
                    </button>
                  </span>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
