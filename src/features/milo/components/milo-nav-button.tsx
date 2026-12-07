'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, type ReactNode } from 'react';
import { MiloAvatar } from '@/features/milo/components/milo-avatar';
import { miloActions, useMiloState } from '@/features/milo/milo-store';

/** Tiempo (ms) que se muestra el aviso "estoy aquí adentro". */
const HINT_MS = 5000;

/**
 * Escondite de Milo en la barra de navegación: aparece después de que el visitante lo cierra.
 */
export function MiloNavButton(): ReactNode {
  const t = useTranslations('milo');
  const { home, showNavHint } = useMiloState();

  useEffect(() => {
    if (!showNavHint) return undefined;
    const timer = window.setTimeout(miloActions.hideNavHint, HINT_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [showNavHint]);

  return (
    <AnimatePresence>
      {home === 'nav' && (
        <motion.div
          className="relative"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 14 }}
        >
          <motion.button
            type="button"
            aria-label={t('open')}
            onClick={miloActions.open}
            className="grid size-11 place-items-center rounded-xl transition hover:bg-white/60"
            animate={{ rotate: [0, -14, 14, -8, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 6 }}
          >
            <MiloAvatar className="size-8 ring-2 ring-white" />
          </motion.button>
          <AnimatePresence>
            {showNavHint && (
              <motion.p
                role="status"
                initial={{ opacity: 0, y: -6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                className="absolute top-full right-0 mt-2 w-52 rounded-2xl rounded-tr-sm bg-white px-3.5 py-2.5 text-sm shadow-xl"
              >
                {t('navHint')}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
