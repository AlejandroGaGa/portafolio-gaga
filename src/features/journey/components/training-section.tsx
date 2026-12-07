import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { HobbyMediaKind } from '@/core/enums/hobby-media-kind.enum';
import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';
import { HobbyMediaStrip } from '@/features/journey/components/hobby-media-strip';

/** Fotos de eventos de formación. */
const PHOTOS = [
  { src: '/media/training/odoo-1.jpg', altKey: 'photo1' },
  { src: '/media/training/odoo-2.jpg', altKey: 'photo2' },
] as const;

/**
 * Formación continua: lo que las empresas han invertido en mí y por qué vale la pena.
 */
export function TrainingSection(): ReactNode {
  const t = useTranslations('training');
  const media: readonly HobbyMedia[] = PHOTOS.map((photo) => ({
    kind: HobbyMediaKind.IMAGE,
    src: photo.src,
    alt: t(photo.altKey),
  }));

  return (
    <section
      id="training"
      aria-labelledby="training-title"
      className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:px-10"
    >
      <div>
        <p className="text-ink-soft text-xs font-semibold tracking-[0.2em] uppercase">
          {t('eyebrow')}
        </p>
        <h2
          id="training-title"
          className="font-display mt-3 text-4xl tracking-tight text-balance md:text-5xl"
        >
          {t('title')}
        </h2>
        <p className="text-ink-soft mt-5 text-justify leading-relaxed hyphens-auto">{t('text')}</p>
        <blockquote className="border-beige-deep mt-6 border-l-2 pl-5 text-lg leading-snug">
          {t('belief')}
        </blockquote>
      </div>
      <HobbyMediaStrip media={media} />
    </section>
  );
}
