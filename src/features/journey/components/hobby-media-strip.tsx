import Image from 'next/image';
import type { ReactNode } from 'react';
import { HobbyMediaKind } from '@/core/enums/hobby-media-kind.enum';
import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';

/** Atributo que excluye a una zona del gesto horizontal de cambio de capítulo. */
export const SCROLL_X_ATTRIBUTE = 'data-scroll-x';

/**
 * Tira horizontal de fotos y videos de un pasatiempo.
 *
 * @remarks
 * Los videos no se descargan hasta reproducirlos (`preload="none"`) y muestran su portada.
 */
export function HobbyMediaStrip({ media }: { readonly media: readonly HobbyMedia[] }): ReactNode {
  const attributes = { [SCROLL_X_ATTRIBUTE]: '' };

  return (
    <ul
      {...attributes}
      className="-mx-5 flex snap-x snap-mandatory [scrollbar-width:thin] gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0"
    >
      {media.map((item) => (
        <li
          key={item.src}
          className="relative aspect-[4/5] w-52 shrink-0 snap-start overflow-hidden rounded-2xl bg-white/60 shadow-sm sm:w-56"
        >
          {item.kind === HobbyMediaKind.VIDEO ? (
            <video
              src={item.src}
              poster={item.poster}
              controls
              playsInline
              preload="none"
              aria-label={item.alt}
              className="size-full object-cover"
            />
          ) : (
            <Image src={item.src} alt={item.alt} fill sizes="224px" className="object-cover" />
          )}
        </li>
      ))}
    </ul>
  );
}
