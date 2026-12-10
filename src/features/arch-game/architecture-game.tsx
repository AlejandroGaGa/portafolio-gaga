'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useLocale } from 'next-intl';
import { useMemo, useState, type ReactNode } from 'react';
import { ARCH_GAME } from '@/content/arch-game';
import { Locale } from '@/core/enums/locale.enum';
import { ArchBoard } from '@/features/arch-game/arch-board';
import { ArchPalette } from '@/features/arch-game/arch-palette';
import { ArchPickerSheet, tick } from '@/features/arch-game/arch-picker-sheet';
import { RecentPlayers } from '@/features/arch-game/arch-recent';
import { ArchResult } from '@/features/arch-game/arch-result';
import {
  buildServices,
  place,
  remove,
  type LaneId,
  type Service,
} from '@/features/arch-game/arch-services';
import { useArchGame } from '@/features/arch-game/use-arch-game';
import { cn } from '@/shared/utils/cn';

const PLAYER_INPUT_ID = 'arch-game-player';

/**
 * Capítulo "Reto: sobrevive al Black Friday".
 *
 * @remarks
 * Escritorio: se arrastran servicios de la paleta a su capa del tablero.
 * Celular: se toca una capa y una hoja inferior muestra las opciones en tarjetas grandes.
 * No hay pistas al construir: solo al desplegar se ven las metas que fallaron y la eficiencia.
 */
export function ArchitectureGame({
  onOpenChapter,
}: {
  readonly onOpenChapter: (slug: string) => void;
}): ReactNode {
  const locale = useLocale();
  const numberLocale = locale === Locale.EN ? 'en-US' : 'es-MX';
  const copy = ARCH_GAME[locale === Locale.EN ? 'en' : 'es'];
  const services = useMemo(() => buildServices(copy), [copy]);
  const game = useArchGame();
  const [pickerLane, setPickerLane] = useState<LaneId | null>(null);
  const [dragLane, setDragLane] = useState<LaneId | null>(null);

  const select = (service: Service): void => {
    const current = service.lane === 'extras' ? null : game.board[service.lane];
    game.updateBoard((board) =>
      service.lane === 'extras' && board.extras.includes(service.id)
        ? remove(board, 'extras', service.id)
        : place(board, service),
    );
    // En capas de una sola opción, elegir cierra el selector.
    if (service.lane !== 'extras' && current !== service.id) setPickerLane(null);
  };

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-6">
      <ul className="flex min-w-0 flex-wrap gap-2">
        {copy.goals.map((goal) => (
          <li
            key={goal}
            className="border-ink/15 bg-surface/60 inline-flex max-w-full items-center gap-2 rounded-full border py-1.5 pr-3.5 pl-1.5 text-sm"
          >
            <span
              aria-hidden="true"
              className="bg-ink text-cream grid size-5 shrink-0 place-items-center rounded-full"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-3 fill-none stroke-current stroke-[3]"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
            {goal}
          </li>
        ))}
      </ul>
      <p className="text-ink-soft text-sm leading-relaxed">{copy.brief}</p>
      <p className="text-ink text-sm font-medium">
        🏁{' '}
        {game.lastWin === null
          ? copy.firstPlayer
          : copy.lastWin.replace('{cost}', game.lastWin.toLocaleString(numberLocale))}
      </p>

      <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
        <aside className="relative z-30 hidden lg:block">
          <div className="sticky top-24">
            <ArchPalette
              copy={copy}
              services={services}
              numberLocale={numberLocale}
              onDragLane={setDragLane}
              onDrop={(service) => {
                tick();
                select(service);
              }}
            />
          </div>
        </aside>
        <ArchBoard
          copy={copy}
          board={game.board}
          services={services}
          activeLane={dragLane}
          onPick={setPickerLane}
          onRemove={(lane, id) => {
            game.updateBoard((board) => remove(board, lane, id));
          }}
          onInstances={(instances) => {
            game.updateBoard((board) => ({ ...board, instances }));
          }}
        />
      </div>

      <div className="border-ink/15 bg-cream/90 z-20 grid gap-2 rounded-3xl border p-2 shadow-lg backdrop-blur-md sm:flex sm:items-center sm:rounded-full sm:p-1.5 lg:sticky lg:bottom-6">
        <label htmlFor={PLAYER_INPUT_ID} className="sr-only">
          {copy.playerLabel}
        </label>
        <input
          id={PLAYER_INPUT_ID}
          value={game.player}
          maxLength={24}
          autoComplete="nickname"
          placeholder={`${copy.playerLabel} · ${copy.playerPlaceholder}`}
          aria-invalid={game.error === 'name' || undefined}
          onChange={(event) => {
            game.setPlayer(event.target.value);
          }}
          className={cn(
            'bg-surface text-ink focus:border-ink min-h-12 w-full min-w-0 flex-1 rounded-full border px-4 text-[15px] outline-none sm:min-h-11',
            game.error === 'name' ? 'border-[#d64541]' : 'border-ink/20',
          )}
        />
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => void game.deploy()}
          disabled={game.isDeploying}
          className="bg-ink text-cream min-h-12 w-full rounded-full px-5 font-medium whitespace-nowrap disabled:opacity-60 sm:min-h-11 sm:w-auto sm:px-7"
        >
          {game.isDeploying ? copy.deploying : copy.deploy}
        </motion.button>
      </div>
      {game.error && (
        <p role="alert" className="text-center text-sm text-[#d64541]">
          {game.error === 'name' ? copy.playerRequired : copy.needCore}
        </p>
      )}

      <AnimatePresence mode="wait">
        {game.outcome && (
          <ArchResult
            key={`${JSON.stringify(game.outcome.config)}-${String(game.plays[0]?.at ?? 0)}`}
            copy={copy}
            outcome={game.outcome}
            won={game.won}
            comparison={game.comparison}
            numberLocale={numberLocale}
            onOpenChapter={onOpenChapter}
            onReset={game.reset}
          />
        )}
      </AnimatePresence>

      <RecentPlayers
        title={copy.recentTitle}
        empty={copy.recentEmpty}
        down={copy.recentDown}
        plays={game.plays}
        numberLocale={numberLocale}
        perMonth={copy.perMonth}
      />

      <ArchPickerSheet
        copy={copy}
        lane={pickerLane}
        board={game.board}
        services={services}
        numberLocale={numberLocale}
        onSelect={select}
        onClose={() => {
          setPickerLane(null);
        }}
      />
    </div>
  );
}
