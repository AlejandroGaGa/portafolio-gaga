'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useState, type ReactNode } from 'react';
import { miloActions } from '@/features/milo/milo-store';

/** Duración (ms) de la bienvenida antes de mostrar el portafolio. */
const SPLASH_MS = 3200;
/** Se muestra una vez por sesión del navegador. */
const SEEN_KEY = 'milo-splash-seen';

function wasSeen(): boolean {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Pantalla de bienvenida: Milo saluda y "monta" el portafolio mientras carga.
 */
export function MiloSplash(): ReactNode {
  const t = useTranslations('milo');
  const [isVisible, setVisible] = useState(true);

  useEffect(() => {
    if (wasSeen()) {
      miloActions.finishSplash();
      const skip = window.setTimeout(() => {
        setVisible(false);
      }, 0);
      return () => {
        window.clearTimeout(skip);
      };
    }
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        // Sin almacenamiento: se volverá a mostrar en la siguiente visita.
      }
      document.body.style.overflow = overflow;
      setVisible(false);
    }, SPLASH_MS);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={miloActions.finishSplash}>
      {isVisible && (
        <motion.div
          key="splash"
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center gap-6 bg-[#faf6ef] px-6 in-data-[splash=seen]:hidden"
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.5, ease: 'easeInOut' } }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.35, type: 'spring', stiffness: 240, damping: 18 }}
            className="relative max-w-xs rounded-2xl rounded-b-sm bg-white px-5 py-4 text-center text-base leading-snug shadow-xl"
          >
            <p className="font-display text-lg">{t('splashHello')}</p>
            <p className="text-ink-soft mt-1 text-sm">{t('splashText')}</p>
            <span className="absolute -bottom-2 left-1/2 size-4 -translate-x-1/2 rotate-45 bg-white" />
          </motion.div>

          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          >
            <motion.div
              className="w-40 drop-shadow-2xl sm:w-48"
              style={{ transformOrigin: '50% 90%' }}
              animate={{ rotate: [0, -6, 6, -6, 6, 0], y: [0, -6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.3, ease: 'easeInOut' }}
            >
              <Image
                src="/images/milo/milo.webp"
                alt=""
                width={500}
                height={640}
                preload
                sizes="192px"
                className="h-auto w-full"
              />
            </motion.div>
          </motion.div>

          <div className="bg-ink/10 h-1.5 w-48 overflow-hidden rounded-full" aria-hidden="true">
            <motion.span
              className="bg-ink block h-full rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: SPLASH_MS / 1000 - 0.2, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
          <p className="text-ink-soft font-mono text-xs">{t('splashLoading')}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
