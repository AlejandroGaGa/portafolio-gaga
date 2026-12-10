'use client';

import { useEffect, useState } from 'react';
import { MIN_COST, evaluate, isWin, type ArchConfig } from '@/features/arch-game/arch-game-logic';
import type { PlayEntry } from '@/features/arch-game/arch-recent';
import {
  EMPTY_BOARD,
  isDeployable,
  toConfig,
  type Board,
} from '@/features/arch-game/arch-services';

const PLAYER_KEY = 'arch-game-player';

export interface Outcome {
  readonly config: ArchConfig;
  readonly goals: ReturnType<typeof evaluate>;
  /** Costo de la última persona que ganó antes de este intento. */
  readonly previous: number | null;
}

export type Comparison =
  | { readonly kind: 'perfect' }
  | { readonly kind: 'beat' | 'lost'; readonly diff: number }
  | { readonly kind: 'tied' }
  | null;

/**
 * Estado del reto: tablero, jugador, registro compartido y despliegue (el servidor vuelve
 * a simular y guarda el intento).
 */
export interface ArchGameState {
  readonly board: Board;
  readonly updateBoard: (next: (current: Board) => Board) => void;
  readonly reset: () => void;
  readonly outcome: Outcome | null;
  readonly won: boolean;
  readonly comparison: Comparison;
  readonly isDeploying: boolean;
  readonly deploy: () => Promise<void>;
  readonly lastWin: number | null;
  readonly plays: readonly PlayEntry[];
  readonly player: string;
  readonly setPlayer: (value: string) => void;
  readonly error: 'name' | 'core' | null;
}

export function useArchGame(): ArchGameState {
  const [board, setBoard] = useState<Board>(EMPTY_BOARD);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [isDeploying, setDeploying] = useState(false);
  const [lastWin, setLastWin] = useState<number | null>(null);
  const [plays, setPlays] = useState<readonly PlayEntry[]>([]);
  const [player, setPlayer] = useState('');
  const [error, setError] = useState<'name' | 'core' | null>(null);

  useEffect(() => {
    // Se lee después de hidratar para no desajustar el HTML del servidor.
    const timer = window.setTimeout(() => {
      try {
        setPlayer(window.localStorage.getItem(PLAYER_KEY) ?? '');
      } catch {
        // Sin almacenamiento.
      }
    }, 0);
    fetch('/api/arch-game')
      .then(async (response) =>
        response.ok
          ? ((await response.json()) as { last: { cost: number } | null; plays: PlayEntry[] })
          : null,
      )
      .then((data) => {
        setLastWin(data?.last?.cost ?? null);
        setPlays(data?.plays ?? []);
      })
      .catch(() => undefined);
    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  const updateBoard = (next: (current: Board) => Board): void => {
    setBoard(next);
    setOutcome(null);
    setError(null);
  };

  const deploy = async (): Promise<void> => {
    const name = player.trim();
    if (name.length < 2) {
      setError('name');
      return;
    }
    if (!isDeployable(board)) {
      setError('core');
      return;
    }
    setError(null);
    try {
      window.localStorage.setItem(PLAYER_KEY, name);
    } catch {
      // Ignorado.
    }
    setDeploying(true);
    setOutcome(null);
    const config = toConfig(board);
    const goals = evaluate(config);
    const [response] = await Promise.all([
      fetch('/api/arch-game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, config }),
      }).catch(() => null),
      new Promise((resolve) => setTimeout(resolve, 1400)),
    ]);
    const data = response?.ok
      ? ((await response.json()) as { previous: { cost: number } | null; plays: PlayEntry[] })
      : null;
    if (data) setPlays(data.plays);
    setOutcome({ config, goals, previous: data ? (data.previous?.cost ?? null) : lastWin });
    if (isWin(goals)) setLastWin(goals.cost);
    setDeploying(false);
  };

  const won = outcome ? isWin(outcome.goals) : false;
  let comparison: Comparison = null;
  if (outcome && won) {
    const diff = outcome.previous === null ? null : outcome.previous - outcome.goals.cost;
    if (outcome.goals.cost <= MIN_COST) comparison = { kind: 'perfect' };
    else if (diff === null) comparison = null;
    else if (diff === 0) comparison = { kind: 'tied' };
    else comparison = { kind: diff > 0 ? 'beat' : 'lost', diff: Math.abs(diff) };
  }

  return {
    board,
    updateBoard,
    reset: () => {
      setBoard(EMPTY_BOARD);
      setOutcome(null);
    },
    outcome,
    won,
    comparison,
    isDeploying,
    deploy,
    lastWin,
    plays,
    player,
    setPlayer: (value: string) => {
      setPlayer(value);
      if (error === 'name') setError(null);
    },
    error,
  };
}
