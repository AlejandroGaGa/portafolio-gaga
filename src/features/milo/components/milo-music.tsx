'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, type ReactNode } from 'react';
import { MiloAvatar } from '@/features/milo/components/milo-avatar';
import { miloActions, useMiloState } from '@/features/milo/milo-store';

/** Canción que "pone" Milo. */
const TRACK = '/media/music/milo-track.mp3';
/** Espera (ms) tras la bienvenida antes de ofrecer la música. */
const OFFER_DELAY_MS = 1200;
const VOLUME = 0.35;
/** La oferta se muestra una vez por sesión. */
const OFFERED_KEY = 'milo-music-offered';

/**
 * Música de fondo puesta por Milo: la ofrece con un mensaje y nunca suena sin permiso
 * (los navegadores bloquean el audio automático).
 */
export function MiloMusic(): ReactNode {
  const t = useTranslations('milo');
  const { isSplashDone, music, isOpen } = useMiloState();

  const wasOpened = useRef(false);

  // Solo se ofrece después de que la persona abrió y cerró el chat de Milo.
  useEffect(() => {
    if (isOpen) {
      wasOpened.current = true;
      return undefined;
    }
    if (!isSplashDone || !wasOpened.current) return undefined;
    try {
      if (window.sessionStorage.getItem(OFFERED_KEY) === '1') return undefined;
    } catch {
      // Sin almacenamiento: se ofrece igual.
    }
    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(OFFERED_KEY, '1');
      } catch {
        // Ignorado.
      }
      miloActions.offerMusic();
    }, OFFER_DELAY_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [isSplashDone, isOpen]);

  return (
    <>
      <audio
        ref={(element) => {
          if (element) element.volume = VOLUME;
          miloActions.registerAudio(element);
        }}
        src={TRACK}
        loop
        preload="none"
        onPlay={() => {
          miloActions.syncMusic(true);
        }}
        onPause={() => {
          miloActions.syncMusic(false);
        }}
      />
      <AnimatePresence>
        {music === 'offered' && !isOpen && (
          <motion.div
            role="dialog"
            aria-label={t('musicOffer')}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="bg-surface fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[58] mx-auto flex max-w-sm flex-col gap-3 rounded-2xl p-4 shadow-2xl sm:right-6 sm:left-auto sm:mx-0"
          >
            <div className="flex gap-3">
              <MiloAvatar className="size-11" />
              <p className="text-sm leading-snug">{t('musicOffer')}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  miloActions.declineMusic();
                }}
                className="border-ink/15 min-h-11 flex-1 rounded-full border text-sm font-medium"
              >
                {t('musicNo')}
              </button>
              <button
                type="button"
                onClick={miloActions.toggleMusic}
                className="bg-ink text-cream min-h-11 flex-1 rounded-full text-sm font-medium"
              >
                {t('musicYes')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Botón de la barra para pausar o reanudar la música; aparece una vez que sonó.
 */
export function MiloMusicToggle(): ReactNode {
  const t = useTranslations('milo');
  const { music } = useMiloState();
  if (music !== 'playing' && music !== 'paused') return null;
  const isPlaying = music === 'playing';

  return (
    <button
      type="button"
      onClick={miloActions.toggleMusic}
      aria-label={isPlaying ? t('musicMute') : t('musicPlay')}
      aria-pressed={!isPlaying}
      className="hover:bg-surface/60 grid size-11 place-items-center rounded-xl transition"
    >
      {isPlaying ? (
        <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
          {[0, 1, 2, 3].map((bar) => (
            <motion.span
              key={bar}
              className="bg-ink w-[3px] rounded-full"
              animate={{ height: ['30%', '100%', '45%', '80%', '30%'] }}
              transition={{ duration: 1.1, repeat: Infinity, delay: bar * 0.15 }}
            />
          ))}
        </span>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="size-5 fill-none stroke-current stroke-2"
          aria-hidden="true"
        >
          <path d="M4 9v6h4l5 4V5L8 9z" className="fill-current" />
          <path d="m16 9 5 6m0-6-5 6" />
        </svg>
      )}
    </button>
  );
}
