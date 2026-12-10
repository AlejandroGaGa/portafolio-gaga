'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useState, type ReactNode } from 'react';
import { useMiloState } from '@/features/milo/milo-store';
import { HandIcon } from '@/shared/handedness/hand-icon';
import { setHand, useHand } from '@/shared/handedness/handedness-store';

/** Espera (ms) tras la bienvenida antes de preguntar. */
const ASK_DELAY_MS = 1500;

/**
 * Pregunta en móvil si el visitante es zurdo o diestro, para acomodar los controles
 * principales del lado de su pulgar. Se pregunta una sola vez; se cambia desde el menú.
 */
/** Pregunta la mano dominante la primera vez que se abre un capítulo (solo móvil). */
export function HandednessPrompt({ isDetailOpen }: { readonly isDetailOpen: boolean }): ReactNode {
  const t = useTranslations('hand');
  const hand = useHand();
  const { isSplashDone, music, isOpen } = useMiloState();
  const [isReady, setReady] = useState(false);
  const canAsk = isSplashDone && isDetailOpen && music !== 'offered' && !isOpen;

  useEffect(() => {
    if (!canAsk || hand !== null) return undefined;
    const timer = window.setTimeout(() => {
      setReady(true);
    }, ASK_DELAY_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [canAsk, hand]);

  const isVisible = isReady && hand === null && canAsk;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="hand-prompt"
          className="fixed inset-0 z-[65] flex items-end bg-black/30 backdrop-blur-[2px] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="hand-title"
            className="bg-cream w-full rounded-t-[2rem] px-6 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
          >
            <span className="bg-ink/15 mx-auto mb-6 block h-1.5 w-10 rounded-full" />
            <p className="eyebrow">{t('eyebrow')}</p>
            <h2 id="hand-title" className="font-display mt-3 text-3xl leading-tight tracking-tight">
              {t('title')}
            </h2>
            <p className="text-ink-soft mt-2 text-sm leading-relaxed">{t('text')}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {(['left', 'right'] as const).map((side) => (
                <motion.button
                  key={side}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setHand(side);
                  }}
                  className="border-ink/15 hover:border-ink bg-surface/70 flex flex-col items-center gap-3 rounded-3xl border py-6 transition"
                >
                  <HandIcon mirrored={side === 'left'} className="text-ink size-12" />
                  <span className="font-medium">{t(side)}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Selector compacto para cambiar de mano después (vive en el menú, solo en móvil).
 */
export function HandednessSwitch(): ReactNode {
  const t = useTranslations('hand');
  const hand = useHand() ?? 'right';

  return (
    <div className="flex items-center justify-between gap-3 px-3 py-2 lg:hidden">
      <span className="text-ink-soft text-sm">{t('switch')}</span>
      <div className="bg-ink/5 flex rounded-full p-1">
        {(['left', 'right'] as const).map((side) => (
          <button
            key={side}
            type="button"
            aria-pressed={hand === side}
            onClick={() => {
              setHand(side);
            }}
            className={
              hand === side
                ? 'bg-ink text-cream min-h-9 rounded-full px-3 text-xs font-medium'
                : 'text-ink-soft min-h-9 rounded-full px-3 text-xs font-medium'
            }
          >
            {t(side)}
          </button>
        ))}
      </div>
    </div>
  );
}
