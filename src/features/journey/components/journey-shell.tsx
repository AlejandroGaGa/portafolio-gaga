'use client';

import { AnimatePresence, LayoutGroup, MotionConfig } from 'motion/react';
import { useLocale } from 'next-intl';
import type { ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Profile } from '@/core/interfaces/profile.interface';
import { ChapterDetail } from '@/features/journey/components/chapter-detail';
import { ChapterGallery } from '@/features/journey/components/chapter-gallery';
import { ContactSection } from '@/features/journey/components/contact-section';
import { HERO_PHOTO_ID, HeroSection } from '@/features/journey/components/hero-section';
import { MobileChapterCarousel } from '@/features/journey/components/mobile-chapter-carousel';
import { LegacySynthesis } from '@/features/journey/components/legacy-synthesis';
import { SiteHeader } from '@/features/journey/components/site-header';
import { useChapterDetail } from '@/features/journey/hooks/use-chapter-detail.hook';
import { useElementVisibility } from '@/features/journey/hooks/use-element-visibility.hook';
import { useHorizontalPin } from '@/features/journey/hooks/use-horizontal-pin.hook';
import { useInitialChapter } from '@/features/journey/hooks/use-initial-chapter.hook';
import { TrainingSection } from '@/features/journey/components/training-section';
import { useSmoothScroll } from '@/features/journey/hooks/use-smooth-scroll.hook';
import { localePrefix } from '@/i18n/locale';
import { AmbientBackground } from '@/shared/components/ambient-background';
import { Milo } from '@/features/milo/components/milo';
import { ChallengeDialog } from '@/features/journey/components/challenge-dialog';
import { BuiltWithSection } from '@/features/journey/components/built-with-section';
import { RecommendationsSection } from '@/features/recommend/recommendations-section';
import { HandednessPrompt } from '@/shared/handedness/handedness-prompt';
import { MiloMusic } from '@/features/milo/components/milo-music';
import { MiloSplash } from '@/features/milo/components/milo-splash';
import { useExclusiveMedia } from '@/shared/hooks/use-exclusive-media.hook';
import { isDesktopViewport } from '@/shared/utils/viewport';

/** Color del fondo antes de entrar al primer capítulo. */
const NEUTRAL_COLOR = '#e6d7bf';

/** Alto que ocupa el encabezado fijo (margen + barra). */
const HEADER_HEIGHT = 72;

/**
 * Props de {@link JourneyShell}.
 */
interface JourneyShellProps {
  readonly profile: Profile;
  readonly chapters: readonly Chapter[];
  /** Capítulo a mostrar al cargar (deep link). */
  readonly initialSlug?: string;
}

/**
 * Orquesta el recorrido: conecta hooks de scroll y navegación con componentes que solo pintan.
 *
 * @remarks
 * Escritorio: galería horizontal y detalle a pantalla completa.
 * Móvil: capítulos verticales con barra de progreso inferior.
 */
export function JourneyShell({ profile, chapters, initialSlug }: JourneyShellProps): ReactNode {
  const { scrollTo, scrollToY, setLocked } = useSmoothScroll();
  const gallery = useHorizontalPin(chapters.length, scrollToY);
  const detail = useChapterDetail(chapters, setLocked, localePrefix(useLocale()));
  useExclusiveMedia();
  const isHeroPhotoVisible = useElementVisibility(HERO_PHOTO_ID, HEADER_HEIGHT);

  /** En escritorio un capítulo se abre en detalle; en móvil se desplaza hasta él. */
  const reveal = (id: string): void => {
    const isChapter = chapters.some((chapter) => chapter.slug === id);
    if (isChapter) detail.open(id);
    else scrollTo(id);
  };
  useInitialChapter(initialSlug, reveal);

  const highlighted = [detail.index, gallery.activeIndex].find((i) => i >= 0) ?? -1;
  const color = chapters[highlighted]?.brand.color ?? NEUTRAL_COLOR;
  const isDetailOpen = detail.index >= 0;

  return (
    <MotionConfig reducedMotion="user">
      <AmbientBackground color={color} />
      <LayoutGroup>
        <div inert={isDetailOpen}>
          <SiteHeader
            profile={profile}
            chapters={chapters}
            showAvatar={!isHeroPhotoVisible}
            onNavigate={reveal}
          />
          <main>
            <HeroSection
              profile={profile}
              onStart={() => {
                scrollTo(isDesktopViewport() ? 'chapters' : 'timeline');
              }}
              onReviews={() => {
                scrollTo('recomendaciones');
              }}
            />
            <ChapterGallery
              chapters={chapters}
              sectionRef={gallery.sectionRef}
              trackRef={gallery.trackRef}
              x={gallery.x}
              travel={gallery.height}
              activeIndex={gallery.activeIndex}
              openIndex={detail.index}
              onOpen={detail.open}
              onFocusIndex={gallery.scrollToIndex}
            />
            <div className="lg:hidden">
              <MobileChapterCarousel
                chapters={chapters}
                openIndex={detail.index}
                onOpen={detail.open}
              />
            </div>
            <LegacySynthesis chapters={chapters} />
            <RecommendationsSection />
            <TrainingSection />
            <ContactSection profile={profile} />
            <BuiltWithSection />
          </main>
        </div>

        <AnimatePresence>
          {isDetailOpen && (
            <ChapterDetail
              key="chapter-detail"
              chapters={chapters}
              index={detail.index}
              onOpen={detail.open}
              onClose={detail.close}
            />
          )}
        </AnimatePresence>
      </LayoutGroup>
      <Milo />
      <MiloSplash />
      <MiloMusic />
      <HandednessPrompt isDetailOpen={isDetailOpen} />
      <ChallengeDialog chapters={chapters} />
    </MotionConfig>
  );
}
