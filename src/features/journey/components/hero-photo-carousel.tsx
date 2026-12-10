'use client';

import Image from '@/shared/components/skeleton-image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useState, type ReactNode } from 'react';
import { HobbyMediaKind } from '@/core/enums/hobby-media-kind.enum';
import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';
import type { Profile } from '@/core/interfaces/profile.interface';
import { ExpandIcon } from '@/shared/components/expand-icon';
import { MediaLightbox } from '@/shared/components/media-lightbox';
import { ProfilePhoto } from '@/shared/components/profile-photo';
import { cn } from '@/shared/utils/cn';

/** Tiempo que permanece cada foto antes de avanzar. */
const SLIDE_INTERVAL_MS = 4500;

function carouselItems(profile: Profile, alt: string): readonly HobbyMedia[] {
  const portrait = profile.photo
    ? [{ kind: HobbyMediaKind.IMAGE, src: profile.photo.portrait, alt }]
    : [];
  return [...portrait, ...(profile.gallery ?? [])];
}

/**
 * Props de {@link HeroPhotoCarousel}.
 */
interface HeroPhotoCarouselProps {
  readonly id: string;
  readonly profile: Profile;
  readonly className: string;
}

/**
 * Foto de portada que rota sola entre el retrato y la galería; al tocarla se amplía.
 *
 * @remarks
 * Se detiene con el puntero encima, con el visor abierto o con movimiento reducido.
 */
export function HeroPhotoCarousel({ id, profile, className }: HeroPhotoCarouselProps): ReactNode {
  const t = useTranslations();
  const reduceMotion = useReducedMotion() ?? false;
  const alt = t('common.photoAlt', { name: profile.fullName });
  const items = carouselItems(profile, alt);
  const [current, setCurrent] = useState(0);
  const [isHovered, setHovered] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const isPaused = isHovered || open !== null || reduceMotion || items.length < 2;

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setCurrent((value) => (value + 1) % items.length);
    }, SLIDE_INTERVAL_MS);
    return () => {
      window.clearInterval(timer);
    };
  }, [isPaused, items.length]);

  const slide = items[current];

  return (
    <div className="flex flex-col items-center gap-3 md:order-last">
      <button
        id={id}
        type="button"
        aria-label={t('lightbox.expand', { item: slide?.alt ?? alt })}
        onClick={() => {
          setOpen(current);
        }}
        onPointerEnter={() => {
          setHovered(true);
        }}
        onPointerLeave={() => {
          setHovered(false);
        }}
        className={cn('group skeleton relative block cursor-zoom-in', className)}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={current}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            {current === 0 && profile.photo ? (
              <ProfilePhoto profile={profile} variant="responsive" alt={alt} priority />
            ) : (
              slide && (
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(min-width: 1280px) 352px, (min-width: 768px) 288px, 128px"
                  className="object-cover"
                />
              )
            )}
          </motion.div>
        </AnimatePresence>
        <span className="absolute right-3 bottom-3 hidden size-9 place-items-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100 md:grid">
          <ExpandIcon className="size-4" />
        </span>
      </button>

      {items.length > 1 && (
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('lightbox.label')}>
          {items.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-label={item.alt}
              aria-current={index === current}
              onClick={() => {
                setCurrent(index);
              }}
              className="grid h-6 place-items-center"
            >
              <span
                className={cn(
                  'block h-1.5 rounded-full transition-all duration-500',
                  index === current ? 'bg-ink w-5' : 'bg-ink/25 w-1.5',
                )}
              />
            </button>
          ))}
        </div>
      )}

      <MediaLightbox items={items} index={open} onIndexChange={setOpen} />
    </div>
  );
}
