'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';
import { cn } from '@/shared/utils/cn';

/**
 * Video del carrusel con controles propios: botón de reproducir/pausar centrado,
 * barra de progreso y silencio.
 *
 * @remarks
 * Los controles nativos se desacomodaban con la escala del carrusel; estos siempre quedan
 * al centro del video. Solo el elemento activo responde y se pausa al dejar de estarlo.
 */
export function VideoSlide({
  item,
  isActive,
}: {
  readonly item: HobbyMedia;
  readonly isActive: boolean;
}): ReactNode {
  const t = useTranslations('video');
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setPlaying] = useState(false);
  const [isMuted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isActive) videoRef.current?.pause();
  }, [isActive]);

  const toggle = (): void => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  return (
    <div className="absolute inset-0">
      <video
        ref={videoRef}
        src={item.src}
        poster={item.poster}
        playsInline
        preload="none"
        muted={isMuted}
        aria-label={item.alt}
        onPlay={() => {
          setPlaying(true);
        }}
        onPause={() => {
          setPlaying(false);
        }}
        onEnded={() => {
          setPlaying(false);
        }}
        onTimeUpdate={(event) => {
          const { currentTime, duration } = event.currentTarget;
          setProgress(duration ? currentTime / duration : 0);
        }}
        className="relative size-full object-contain"
      />

      {isActive && (
        <>
          <button
            type="button"
            aria-label={isPlaying ? t('pause') : t('play')}
            onClick={toggle}
            className="group absolute inset-0 grid place-items-center"
          >
            <AnimatePresence>
              {!isPlaying && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.3 }}
                  transition={{ duration: 0.25 }}
                  className="grid size-16 place-items-center rounded-full bg-white/90 text-neutral-900 shadow-xl backdrop-blur-md transition group-hover:scale-105"
                >
                  <svg viewBox="0 0 24 24" className="ml-1 size-7 fill-current" aria-hidden="true">
                    <path d="M7 4.5v15l12-7.5z" />
                  </svg>
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            aria-label={isMuted ? t('unmute') : t('mute')}
            onClick={() => {
              setMuted((value) => !value);
            }}
            className={cn(
              'absolute right-3 bottom-4 grid size-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur-md transition hover:bg-black/70',
              !isPlaying && progress === 0 && 'opacity-0',
            )}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5 fill-none stroke-current stroke-2"
              aria-hidden="true"
            >
              <path d="M4 9v6h4l5 4V5L8 9z" className="fill-current" />
              {isMuted ? (
                <path d="m16 9 5 6m0-6-5 6" />
              ) : (
                <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
              )}
            </svg>
          </button>

          <span className="absolute inset-x-0 bottom-0 h-1 bg-white/25" aria-hidden="true">
            <span
              className="block h-full bg-white transition-[width] duration-200 ease-linear"
              style={{ width: `${String(progress * 100)}%` }}
            />
          </span>
        </>
      )}
    </div>
  );
}
