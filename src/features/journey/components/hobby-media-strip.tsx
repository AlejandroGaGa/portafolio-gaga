'use client';

import Image from '@/shared/components/loading-image';
import { useTranslations } from 'next-intl';
import { useRef, useState, type ReactNode } from 'react';
import { HobbyMediaKind } from '@/core/enums/hobby-media-kind.enum';
import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';
import { ChevronIcon } from '@/shared/components/chevron-icon';
import { VideoSlide } from '@/features/journey/components/video-slide';
import { ExpandIcon } from '@/shared/components/expand-icon';
import { MediaLightbox } from '@/shared/components/media-lightbox';
import { cn } from '@/shared/utils/cn';

/** Atributo que excluye a una zona del gesto horizontal de cambio de capítulo. */
export const SCROLL_X_ATTRIBUTE = 'data-scroll-x';

/**
 * Carrusel de fotos y videos de un pasatiempo.
 *
 * @remarks
 * Cada elemento se muestra completo (sin recortes) sobre un fondo difuminado de sí mismo.
 * Se navega deslizando, con flechas o con los puntos; cualquier elemento se puede ampliar.
 */
export function HobbyMediaStrip({ media }: { readonly media: readonly HobbyMedia[] }): ReactNode {
  const t = useTranslations('lightbox');
  const trackRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const attributes = { [SCROLL_X_ATTRIBUTE]: '' };

  const goTo = (index: number): void => {
    const track = trackRef.current;
    const slide = track?.children[index];
    if (!track || !(slide instanceof HTMLElement)) return;
    const left = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    track.scrollTo({ left, behavior: 'smooth' });
  };

  /** El elemento activo es el más cercano al centro del carrusel. */
  const onScroll = (): void => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let nearest = 0;
    let distance = Number.POSITIVE_INFINITY;
    [...track.children].forEach((child, index) => {
      if (!(child instanceof HTMLElement)) return;
      const gap = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center);
      if (gap < distance) {
        distance = gap;
        nearest = index;
      }
    });
    setCurrent(nearest);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <ul
          ref={trackRef}
          {...attributes}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain rounded-3xl [&::-webkit-scrollbar]:hidden"
        >
          {media.map((item, index) => (
            <li
              key={item.src}
              className={cn(
                'relative h-[min(68svh,32rem)] w-full shrink-0 snap-center overflow-hidden rounded-3xl bg-neutral-900 shadow-lg transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-[64%] md:first:ml-[18%] md:last:mr-[18%]',
                index === current
                  ? cn(
                      'scale-100 opacity-100 md:shadow-2xl',
                      item.kind === HobbyMediaKind.IMAGE && 'cursor-zoom-in',
                    )
                  : 'md:scale-[0.86] md:cursor-pointer md:opacity-45 md:saturate-50',
              )}
              onClick={() => {
                // El activo se amplía al tocarlo (los videos usan su propio botón de play).
                if (index !== current) goTo(index);
                else if (item.kind === HobbyMediaKind.IMAGE) setOpen(index);
              }}
            >
              <Slide
                item={item}
                isNear={Math.abs(index - current) <= 1}
                isActive={index === current}
              />
              <button
                type="button"
                aria-label={t('expand', { item: item.alt })}
                onClick={() => {
                  setOpen(index);
                }}
                className={cn(
                  'absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur-md transition hover:bg-black/70',
                  index !== current && 'md:pointer-events-none md:opacity-0',
                )}
              >
                <ExpandIcon />
              </button>
            </li>
          ))}
        </ul>

        {media.length > 1 && (
          <>
            <NavButton
              side="left"
              label={t('previous')}
              hidden={current === 0}
              onClick={() => {
                goTo(current - 1);
              }}
            />
            <NavButton
              side="right"
              label={t('next')}
              hidden={current === media.length - 1}
              onClick={() => {
                goTo(current + 1);
              }}
            />
          </>
        )}
      </div>

      {media.length > 1 && (
        <div className="flex items-center justify-center gap-3">
          <span className="text-ink-soft text-xs tabular-nums">
            {current + 1} / {media.length}
          </span>
          <div className="flex gap-1">
            {media.map((item, index) => (
              <button
                key={item.src}
                type="button"
                aria-label={item.alt}
                aria-current={index === current}
                onClick={() => {
                  goTo(index);
                }}
                className="tap-area grid h-6 place-items-center px-0.5"
              >
                <span
                  className={cn(
                    'block h-1.5 rounded-full transition-all duration-300',
                    index === current ? 'bg-ink w-5' : 'bg-ink/20 w-1.5',
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      <MediaLightbox items={media} index={open} onIndexChange={setOpen} />
    </div>
  );
}

/** Un elemento del carrusel: completo al centro y difuminado de fondo. */
function Slide({
  item,
  isNear,
  isActive,
}: {
  readonly item: HobbyMedia;
  readonly isNear: boolean;
  readonly isActive: boolean;
}): ReactNode {
  const backdrop = item.kind === HobbyMediaKind.VIDEO ? item.poster : item.src;
  return (
    <>
      {backdrop && (
        <Image
          src={backdrop}
          alt=""
          fill
          sizes="64px"
          aria-hidden="true"
          loaderClassName="hidden"
          className="scale-110 object-cover opacity-60 blur-2xl"
        />
      )}
      {item.kind === HobbyMediaKind.VIDEO ? (
        <VideoSlide item={item} isActive={isActive} />
      ) : (
        <Image
          src={item.src}
          alt={item.alt}
          fill
          loading={isNear ? 'eager' : 'lazy'}
          sizes="(min-width: 768px) 440px, 100vw"
          loaderClassName="text-white"
          className="object-contain"
        />
      )}
    </>
  );
}

interface NavButtonProps {
  readonly side: 'left' | 'right';
  readonly label: string;
  readonly hidden: boolean;
  readonly onClick: () => void;
}

function NavButton({ side, label, hidden, onClick }: NavButtonProps): ReactNode {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      tabIndex={hidden ? -1 : 0}
      className={cn(
        'text-ink bg-surface/85 absolute top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full shadow-md backdrop-blur-md transition hover:bg-white sm:grid',
        side === 'left' ? 'left-3' : 'right-3',
        hidden && 'pointer-events-none opacity-0',
      )}
    >
      <ChevronIcon direction={side} />
    </button>
  );
}
