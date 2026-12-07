'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useMiloState } from '@/features/milo/milo-store';

/** Tramo del titular: texto normal o resaltado (`<em>`). */
interface Segment {
  readonly text: string;
  readonly em: boolean;
}

/** Un instante de la animación: lo escrito y cuánto dura en pantalla. */
interface Frame {
  readonly buffer: string;
  readonly ms: number;
  /** Muestra el aviso de error de sintaxis. */
  readonly error?: boolean;
}

const START_DELAY_MS = 600;
const TYPE_MS = 85;
const DELETE_MS = 110;
const ERROR_PAUSE_MS = 1300;
/** Error que se "escribe" a media frase antes de corregirse. */
const TYPO = 'rd';

/** Convierte "a <em>b</em> c" en tramos. */
function parse(source: string): readonly Segment[] {
  return source
    .split(/(<em>.*?<\/em>)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('<em>') ? { text: part.slice(4, -5), em: true } : { text: part, em: false },
    );
}

/**
 * Guion de la animación: escribe, se equivoca a la mitad del texto resaltado, se detiene,
 * borra el error y continúa.
 */
function buildFrames(plain: string, typoAt: number): readonly Frame[] {
  const frames: Frame[] = [];
  const jitter = (): number => Math.random() * 60;
  for (let i = 1; i <= plain.length; i += 1) {
    frames.push({ buffer: plain.slice(0, i), ms: TYPE_MS + jitter() });
    if (i !== typoAt) continue;
    const base = plain.slice(0, i);
    for (let t = 1; t <= TYPO.length; t += 1) {
      frames.push({ buffer: base + TYPO.slice(0, t), ms: TYPE_MS + jitter() });
    }
    frames.push({ buffer: base + TYPO, ms: ERROR_PAUSE_MS, error: true });
    for (let t = TYPO.length - 1; t >= 0; t -= 1) {
      frames.push({ buffer: base + TYPO.slice(0, t), ms: DELETE_MS });
    }
  }
  return frames;
}

/** Pinta los primeros `count` caracteres respetando los tramos resaltados. */
function renderUpTo(segments: readonly Segment[], count: number): ReactNode[] {
  let left = count;
  return segments.map((segment, index) => {
    const visible = segment.text.slice(0, Math.max(0, left));
    left -= segment.text.length;
    if (!visible) return null;
    return segment.em ? (
      <em key={index} className="font-light italic">
        {visible}
      </em>
    ) : (
      <span key={index}>{visible}</span>
    );
  });
}

/**
 * Titular que se "escribe" como código: letra por letra, comete un error de sintaxis,
 * lo marca en rojo, lo borra y lo vuelve a escribir.
 *
 * @remarks
 * Reserva el espacio con el texto completo invisible para no mover el diseño y se muestra
 * completo con movimiento reducido. Los lectores de pantalla leen la frase completa.
 */
export function TypedTitle({
  source,
  className,
}: {
  readonly source: string;
  readonly className: string;
}): ReactNode {
  const segments = useMemo(() => parse(source), [source]);
  const plain = segments.map((segment) => segment.text).join('');
  const emStart = segments.findIndex((segment) => segment.em);
  const typoAt =
    emStart > 0
      ? segments.slice(0, emStart).reduce((sum, s) => sum + s.text.length, 0) + 3
      : Math.floor(plain.length / 2);
  const frames = useMemo(() => buildFrames(plain, typoAt), [plain, typoAt]);
  const reduceMotion = useReducedMotion() ?? false;
  const [step, setStep] = useState(-1);
  const { isSplashDone } = useMiloState();

  useEffect(() => {
    if (reduceMotion || !isSplashDone) return undefined;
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

  const frame = reduceMotion ? { buffer: plain } : frames[step];
  const buffer = frame?.buffer ?? '';
  let correct = 0;
  while (correct < buffer.length && buffer[correct] === plain[correct]) correct += 1;
  const wrong = buffer.slice(correct);
  const isError = !reduceMotion && Boolean(frames[step]?.error);
  const isDone = buffer === plain;

  return (
    <h1 aria-label={plain} className={`relative ${className}`}>
      <span aria-hidden="true" className="invisible">
        {renderUpTo(segments, plain.length)}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {renderUpTo(segments, correct)}
        {wrong && (
          <span className="relative">
            <em
              className={`font-light italic transition-colors duration-300 ${isError ? 'text-red-600 underline decoration-red-500 decoration-wavy decoration-2 underline-offset-8' : ''}`}
            >
              {wrong}
            </em>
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
        )}
        <motion.span
          className="ml-1 inline-block h-[0.85em] w-[0.07em] translate-y-[0.1em] rounded-full bg-current align-baseline"
          animate={isDone ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }}
          transition={
            isDone ? { duration: 1.1, repeat: Infinity, times: [0, 0.5, 0.5, 1] } : { duration: 0 }
          }
        />
      </span>
    </h1>
  );
}
