'use client';

import { useTranslations } from 'next-intl';
import { useState, type ReactNode } from 'react';
import type { TiktokProfile } from '@/core/interfaces/tiktok-profile.interface';
import { SCROLL_X_ATTRIBUTE } from '@/features/journey/components/hobby-media-strip';
import { TIKTOK_PLAYER_ATTRIBUTE } from '@/shared/hooks/use-exclusive-media.hook';

/**
 * Videos de TikTok incrustados con el reproductor oficial, más el enlace al perfil.
 */
export function TiktokFeed({ profile }: { readonly profile: TiktokProfile }): ReactNode {
  const t = useTranslations('about');
  const attributes = { [SCROLL_X_ATTRIBUTE]: '' };
  const playerAttributes = { [TIKTOK_PLAYER_ATTRIBUTE]: '' };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <a
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-ink text-cream flex min-h-11 w-full items-center justify-center rounded-full px-5 text-sm font-medium sm:inline-flex sm:w-auto"
        >
          {t('tiktokFollow', { handle: profile.handle })}
        </a>
        <p className="text-ink-soft text-sm">{profile.stats}</p>
      </div>
      <ul
        {...attributes}
        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0"
      >
        {profile.videoIds.map((id) => (
          <li
            key={id}
            className="relative aspect-[9/16] w-64 shrink-0 snap-start overflow-hidden rounded-2xl shadow-sm"
          >
            <TiktokFrame
              playerAttributes={playerAttributes}
              src={`https://www.tiktok.com/player/v1/${id}?description=1&rel=0&music_info=1`}
              title={t('tiktokVideo', { handle: profile.handle })}
              loading="lazy"
              allow="encrypted-media; fullscreen; picture-in-picture"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Reproductor de TikTok con skeleton del mismo tamaño mientras carga. */
function TiktokFrame({
  playerAttributes,
  src,
  title,
  loading,
  allow,
}: {
  readonly playerAttributes: Record<string, string>;
  readonly src: string;
  readonly title: string;
  readonly loading: 'lazy' | 'eager';
  readonly allow: string;
}): ReactNode {
  const [isLoaded, setLoaded] = useState(false);
  return (
    <>
      {!isLoaded && <span aria-hidden="true" className="skeleton absolute inset-0" />}
      <iframe
        {...playerAttributes}
        src={src}
        title={title}
        loading={loading}
        allow={allow}
        onLoad={() => {
          setLoaded(true);
        }}
        className={`relative size-full border-0 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </>
  );
}
