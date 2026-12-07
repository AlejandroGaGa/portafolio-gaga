'use client';

import { AnimatePresence, LayoutGroup, MotionConfig } from 'motion/react';
import { useLocale } from 'next-intl';
import type { ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Profile } from '@/core/interfaces/profile.interface';
import { ChapterDetail } from '@/features/journey/components/chapter-detail';
import { ChapterGallery } from '@/features/journey/components/chapter-gallery';
import { ChapterView } from '@/features/journey/components/chapter-view';
import { ContactSection } from '@/features/journey/components/contact-section';
import { HERO_PHOTO_ID, HeroSection } from '@/features/journey/components/hero-section';
import { JourneyTimeline } from '@/features/journey/components/journey-timeline';
import { LegacySynthesis } from '@/features/journey/components/legacy-synthesis';
import { MobileProgressBar } from '@/features/journey/components/mobile-progress-bar';
import { SiteHeader } from '@/features/journey/components/site-header';
import { useActiveChapter } from '@/features/journey/hooks/use-active-chapter.hook';
import { useChapterLabel } from '@/features/journey/hooks/use-chapter-label.hook';
import { useChapterDetail } from '@/features/journey/hooks/use-chapter-detail.hook';
import { useElementVisibility } from '@/features/journey/hooks/use-element-visibility.hook';
import { useHorizontalPin } from '@/features/journey/hooks/use-horizontal-pin.hook';
import { useInitialChapter } from '@/features/journey/hooks/use-initial-chapter.hook';
import { useSmoothScroll } from '@/features/journey/hooks/use-smooth-scroll.hook';
import { localePrefix } from '@/i18n/locale';
import { AmbientBackground } from '@/shared/components/ambient-background';
import { isDesktopViewport } from '@/shared/utils/viewport';

/** Color del fondo antes de entrar al primer capítulo. */
const NEUTRAL_COLOR = '#f2c48d';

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
  const activeIndex = useActiveChapter(chapters.length);
  const gallery = useHorizontalPin(chapters.length, scrollToY);
  const detail = useChapterDetail(chapters, setLocked, localePrefix(useLocale()));
  const chapterLabel = useChapterLabel(chapters);
  const isHeroPhotoVisible = useElementVisibility(HERO_PHOTO_ID, HEADER_HEIGHT);

  /** En escritorio un capítulo se abre en detalle; en móvil se desplaza hasta él. */
  const reveal = (id: string): void => {
    const isChapter = chapters.some((chapter) => chapter.slug === id);
    if (isChapter && isDesktopViewport()) detail.open(id);
    else scrollTo(id);
  };
  useInitialChapter(initialSlug, reveal);

  const highlighted = [detail.index, gallery.activeIndex, activeIndex].find((i) => i >= 0) ?? -1;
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
              <JourneyTimeline chapters={chapters} onNavigate={scrollTo} />
              {chapters.map((chapter, index) => (
                <ChapterView
                  key={chapter.slug}
                  chapter={chapter}
                  index={index}
                  label={chapterLabel(index)}
                  isActive={index === activeIndex}
                />
              ))}
            </div>
            <LegacySynthesis chapters={chapters} />
            <ContactSection profile={profile} />
          </main>
          <MobileProgressBar chapters={chapters} activeIndex={activeIndex} onNavigate={scrollTo} />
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
    </MotionConfig>
  );
}
