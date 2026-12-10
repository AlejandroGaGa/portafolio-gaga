import { useLocale, useTranslations } from 'next-intl';
import { localizedPath } from '@/config/site';
import type { ReactNode } from 'react';
import type { Profile } from '@/core/interfaces/profile.interface';
import { HeroFacts } from '@/features/journey/components/hero-facts';
import { TypedTitle } from '@/features/journey/components/typed-title';
import { HeroPhotoCarousel } from '@/features/journey/components/hero-photo-carousel';

/** Id de la foto de portada; el encabezado la observa para mostrar el avatar. */
export const HERO_PHOTO_ID = 'hero-photo';

/**
 * Props de {@link HeroSection}.
 */
interface HeroSectionProps {
  readonly profile: Profile;
  readonly onStart: () => void;
  /** Lleva a la sección de recomendaciones. */
  readonly onReviews: () => void;
}

/**
 * Portada del sitio: titular, presentación en primera persona y foto.
 */
export function HeroSection({ profile, onStart, onReviews }: HeroSectionProps): ReactNode {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <section
      id="top"
      className="mx-auto grid min-h-dvh max-w-6xl content-center gap-8 px-6 pt-28 pb-20 sm:px-8 md:grid-cols-[minmax(0,1fr)_15rem] md:items-center md:gap-10 md:px-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_22rem]"
    >
      <HeroPhotoCarousel
        id={HERO_PHOTO_ID}
        profile={profile}
        className="border-surface/80 aspect-square w-36 overflow-hidden rounded-full border-4 shadow-xl sm:w-40 md:aspect-[4/5] md:max-h-[70dvh] md:w-full md:rounded-[2rem]"
      />

      <div>
        <p className="eyebrow">{profile.headline}</p>
        <TypedTitle
          source={t.raw('hero.title') as string}
          className="font-display mt-5 max-w-4xl text-[clamp(2rem,min(5.2vw,7dvh),3.5rem)] leading-[1.1] leading-[1.04] tracking-tight text-balance"
        />
        <p className="text-ink-soft mt-6 max-w-xl text-base leading-relaxed hyphens-auto sm:text-lg md:text-justify">
          <span className="sm:hidden">{t('hero.subtitleShort')}</span>
          <span className="hidden sm:inline">{t('hero.subtitle')}</span>
        </p>
        <HeroFacts />

        <div className="mt-10 flex flex-col gap-3 sm:w-fit">
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onStart}
              className="bg-ink text-cream flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-medium shadow-lg transition hover:-translate-y-0.5 active:translate-y-0 sm:inline-flex sm:w-auto"
            >
              {t('hero.start')}
            </button>
            <a
              href={localizedPath(locale, '/cv')}
              target="_blank"
              rel="noopener"
              className="border-ink/20 hover:border-ink bg-surface/60 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-6 font-medium transition hover:-translate-y-0.5 sm:inline-flex sm:w-auto"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4 fill-none stroke-current stroke-2"
                aria-hidden="true"
              >
                <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
              </svg>
              {t('cv.generate')}
            </a>
          </div>
          <a
            href="#recomendaciones"
            onClick={(event) => {
              if (!document.getElementById('recomendaciones')) return;
              event.preventDefault();
              onReviews();
            }}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-[#141210] bg-[#e6d7bf] px-6 font-medium text-[#141210] transition hover:-translate-y-0.5 hover:bg-[#d9c4a2]"
          >
            <span className="text-[#b8955a]" aria-hidden="true">
              ★
            </span>
            {t('hero.reviews')}
          </a>
        </div>
      </div>
    </section>
  );
}
