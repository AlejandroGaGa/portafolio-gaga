import type { ReactNode } from 'react';
import type { Hobby } from '@/core/interfaces/hobby.interface';
import { HobbyMediaStrip } from '@/features/journey/components/hobby-media-strip';
import { TiktokFeed } from '@/features/journey/components/tiktok-feed';
import { HobbyIconGlyph } from '@/shared/components/hobby-icon-glyph';

/**
 * Pasatiempo: ícono, título, descripción y, si los hay, sus fotos, videos o TikToks.
 */
export function HobbyBlock({ hobby }: { readonly hobby: Hobby }): ReactNode {
  return (
    <article className="flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <span className="text-ink bg-surface/80 grid size-10 shrink-0 place-items-center rounded-xl shadow-sm">
          <HobbyIconGlyph icon={hobby.icon} className="size-5" />
        </span>
        <div>
          <h3 className="font-display text-ink text-2xl">{hobby.title}</h3>
          <p className="text-ink-soft mt-1 max-w-2xl leading-relaxed hyphens-auto md:text-justify">
            {hobby.description}
          </p>
        </div>
      </div>
      {hobby.media && hobby.media.length > 0 && <HobbyMediaStrip media={hobby.media} />}
      {hobby.tiktok && <TiktokFeed profile={hobby.tiktok} />}
    </article>
  );
}
