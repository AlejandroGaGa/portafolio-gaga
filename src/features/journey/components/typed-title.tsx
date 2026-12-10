'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react';
import { useMiloState } from '@/features/milo/milo-store';

const noopSubscribe = (): (() => void) => () => undefined;

/** Un instante de la animación: lo escrito de la palabra y cuánto dura en pantalla. */
interface Frame {
  readonly typed: string;
  readonly ms: number;
  /** Muestra el aviso de error de sintaxis. */
  readonly error?: boolean;
}

const START_DELAY_MS = 700;
const TYPE_MS = 120;
const DELETE_MS = 130;
const ERROR_PAUSE_MS = 1300;
/** Error que se "escribe" a mitad de la palabra antes de corregirse. */
const TYPO = 'rd';

/** Separa "antes <em>palabra</em> después". */
function parse(source: string): { before: string; word: string; after: string } {
  const match = /^(.*?)<em>(.*?)<\/em>(.*)$/s.exec(source);
  return match
    ? { before: match[1] ?? '', word: match[2] ?? '', after: match[3] ?? '' }
    : { before: source, word: '', after: '' };
}

/** Guion: escribe la palabra, se equivoca a la mitad, lo marca, borra y la termina. */
function buildFrames(word: string): readonly Frame[] {
  const frames: Frame[] = [];
  const typoAt = Math.max(1, Math.floor(word.length / 2));
  const jitter = (): number => Math.random() * 70;
  for (let i = 1; i <= word.length; i += 1) {
    frames.push({ typed: word.slice(0, i), ms: TYPE_MS + jitter() });
    if (i !== typoAt) continue;
    const base = word.slice(0, i);
    for (let t = 1; t <= TYPO.length; t += 1) {
      frames.push({ typed: base + TYPO.slice(0, t), ms: TYPE_MS + jitter() });
    }
    frames.push({ typed: base + TYPO, ms: ERROR_PAUSE_MS, error: true });
    for (let t = TYPO.length - 1; t >= 0; t -= 1) {
      frames.push({ typed: base + TYPO.slice(0, t), ms: DELETE_MS });
    }
  }
  return frames;
}

/**
 * Titular con efecto de código solo en la palabra resaltada (`<em>`): el resto se lee
 * de inmediato y la palabra se escribe, se equivoca, se marca en rojo y se corrige.
 *
 * @remarks
 * Reserva el ancho de la palabra para no mover el diseño. Con movimiento reducido se
 * muestra completa. Los lectores de pantalla leen la frase completa.
 */
export function TypedTitle({
  source,
  className,
}: {
  readonly source: string;
  readonly className: string;
}): ReactNode {
  const { before, word, after } = useMemo(() => parse(source), [source]);
  const frames = useMemo(() => buildFrames(word), [word]);
  // En el servidor no se conoce la preferencia: se aplica hasta hidratar para evitar desajustes.
  const isHydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const prefersReduced = useReducedMotion() ?? false;
  const reduceMotion = isHydrated && prefersReduced;
  const { isSplashDone } = useMiloState();
  const [step, setStep] = useState(-1);

  useEffect(() => {
    if (reduceMotion || !isSplashDone || frames.length === 0) return undefined;
    let timer = 0;
    const advance = (index: number): void => {
      setStep(index);
      const frame = frames[index];
      if (frame && index + 1 < frames.length) {
        timer = window.setTimeout(() => {
          advance(index + 1);
        }, frame.ms);
      }
    };
    timer = window.setTimeout(() => {
      advance(0);
    }, START_DELAY_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [frames, reduceMotion, isSplashDone]);

  const frame = reduceMotion ? { typed: word } : frames[step];
  const typed = frame?.typed ?? '';
  let correct = 0;
  while (correct < typed.length && typed[correct] === word[correct]) correct += 1;
  const wrong = typed.slice(correct);
  const isError = !reduceMotion && Boolean(frames[step]?.error);
  const isDone = typed === word;
  const plain = `${before}${word}${after}`;

  return (
    <h1 aria-label={plain} className={className}>
      <span aria-hidden="true">
        {before}
        <span className="relative inline-block">
          {/* Reserva el ancho final de la palabra. */}
          <em className="invisible font-light italic">{word}</em>
          <span className="absolute inset-y-0 left-0 whitespace-nowrap">
            <em className="font-light italic">{word.slice(0, correct)}</em>
            {wrong && (
              <em
                className={`font-light italic transition-colors duration-300 ${isError ? 'text-red-600 underline decoration-red-500 decoration-wavy decoration-2 underline-offset-8' : ''}`}
              >
                {wrong}
              </em>
            )}
            {!isDone && (
              <motion.span
                className="ml-0.5 inline-block h-[0.85em] w-[0.07em] translate-y-[0.1em] rounded-full bg-current align-baseline"
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
              />
            )}
            {isError && (
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-full left-0 mb-1 rounded-md bg-red-600 px-2 py-1 font-mono text-[0.7rem] leading-none font-normal tracking-normal whitespace-nowrap text-white not-italic shadow-md md:text-xs"
              >
                SyntaxError: Unexpected token
              </motion.span>
            )}
          </span>
        </span>
        {after}
      </span>
    </h1>
  );
}
