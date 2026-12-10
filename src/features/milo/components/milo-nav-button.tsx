'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, type ReactNode } from 'react';
import { MiloAvatar } from '@/features/milo/components/milo-avatar';
import { useMiloSchedule } from '@/features/milo/hooks/use-milo-schedule.hook';
import { miloActions, useMiloState } from '@/features/milo/milo-store';

/** Tiempo (ms) que se muestra el aviso "estoy aquí adentro". */
const HINT_MS = 5000;

/**
 * Milo vive en la barra de navegación: casi siempre está escondido (se le asoman las orejas)
 * y de vez en cuando sale, saluda con un globo y se vuelve a esconder solo.
 *
 * @remarks
 * Al tocarlo se abre el chat. No se asoma con el chat abierto ni mientras ofrece la música.
 */
export function MiloNavButton(): ReactNode {
  const t = useTranslations('milo');
  const greetings = t.raw('greetings') as readonly string[];
  const { isOpen, showNavHint, isSplashDone, music } = useMiloState();
  const peek = useMiloSchedule(
    isSplashDone && !isOpen && !showNavHint && music !== 'offered',
    greetings.length,
  );
  const isOut = peek !== null || showNavHint;
  const message = showNavHint ? t('navHint') : peek ? greetings[peek.greeting] : null;

  useEffect(() => {
    if (!showNavHint) return undefined;
    const timer = window.setTimeout(miloActions.hideNavHint, HINT_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [showNavHint]);

  return (
    <div className="lg:relative">
      <button
        type="button"
        aria-label={t('open')}
        onClick={miloActions.open}
        className="hover:bg-surface/60 relative grid size-11 place-items-center overflow-hidden rounded-xl transition"
      >
        <motion.span
          className="block"
          initial={false}
          animate={
            isOut
              ? { y: 0, rotate: [0, -14, 12, -8, 0], scale: 1.08 }
              : { y: 15, rotate: 0, scale: 1 }
          }
          transition={
            isOut
              ? {
                  y: { type: 'spring', stiffness: 420, damping: 16 },
                  rotate: { duration: 0.9, delay: 0.2 },
                }
              : { type: 'spring', stiffness: 260, damping: 24 }
          }
          whileHover={{ y: 0 }}
        >
          <MiloAvatar className="ring-surface size-8 ring-2" />
        </motion.span>
      </button>

      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            role="status"
            initial={{ opacity: 0, y: -8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.15 }}
            style={{ transformOrigin: '50% 0%' }}
            className="bg-surface absolute inset-x-2 top-full mt-2 rounded-2xl p-3.5 text-sm leading-snug shadow-xl lg:inset-x-auto lg:right-0 lg:w-64 lg:rounded-tr-sm"
          >
            <button type="button" onClick={miloActions.open} className="text-left">
              {message}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
