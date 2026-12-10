import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { HobbyMediaKind } from '@/core/enums/hobby-media-kind.enum';
import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';
import { Reveal } from '@/shared/components/reveal';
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
      className="section-shell grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:gap-16"
    >
      <Reveal>
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 id="training-title" className="section-title">
          {t('title')}
        </h2>
        <p className="section-lead hidden sm:block">{t('text')}</p>
        <blockquote className="border-beige-deep mt-8 border-l-2 pl-5 text-lg leading-snug">
          {t('belief')}
        </blockquote>
      </Reveal>
      <HobbyMediaStrip media={media} />
    </section>
  );
}
