'use client';

import { motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode, RefObject } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import {
  DetailNextTeaser,
  DetailPreviousLink,
} from '@/features/journey/components/chapter-detail-edges';
import { ChapterObject } from '@/features/journey/components/chapter-object';
import { ChapterTag } from '@/features/journey/components/chapter-tag';
import { ClientBadge } from '@/features/journey/components/client-badge';
import { ArchitectureGame } from '@/features/arch-game/architecture-game';
import { AiChapterBody } from '@/features/journey/components/ai-chapter-body';
import { PersonalChapterBody } from '@/features/journey/components/personal-chapter-body';
import { ImpactStatement } from '@/features/journey/components/impact-statement';
import {
  LEAD_SECTIONS,
  SECTION_ORDER,
  SECTION_RENDERERS,
} from '@/features/journey/registry/section-renderers';
import { Reveal } from '@/shared/components/reveal';
import { useMediaQuery } from '@/shared/hooks/use-media-query.hook';
import { chapterPeriodText } from '@/shared/utils/format-period';

/**
 * Props de {@link ChapterDetailPanel}.
 */
interface ChapterDetailPanelProps {
  readonly chapters: readonly Chapter[];
  readonly index: number;
  /** El logo comparte transición con la galería (solo al abrir desde ella). */
  readonly sharedObject: boolean;
  readonly sentinelRef: RefObject<HTMLDivElement | null>;
  readonly onOpen: (slug: string) => void;
  readonly onClose: () => void;
}

/** Aparición suave de los bloques de texto, después de que el logo llega a su sitio. */
const FADE_IN = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: 0.15 },
} as const;

/**
 * Contenido de un capítulo en el detalle.
 *
 * @remarks
 * Abre con el impacto: empresa, rol, resultado principal, alcance, logros y stack, con el
 * logo a la derecha. Debajo quedan lo que hice, el legado y, al final, el contexto.
 */
export function ChapterDetailPanel(props: ChapterDetailPanelProps): ReactNode {
  const { chapters, index, sharedObject, sentinelRef, onOpen, onClose } = props;
  const t = useTranslations();
  const locale = useLocale();
  const chapter = chapters[index];
  /** En pantallas medianas y grandes el logo va en su columna; en móvil, junto al título. */
  const isWide = useMediaQuery('(min-width: 48rem)');
  if (!chapter) return null;
  const renderSection = (type: (typeof SECTION_ORDER)[number]): ReactNode => {
    const Section = SECTION_RENDERERS[type];
    return (
      <Reveal key={type}>
        <Section chapter={chapter} />
      </Reveal>
    );
  };

  return (
    <>
      <DetailPreviousLink chapter={chapters[index - 1]} onOpen={onOpen} />

      <div className="detail-justify mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 pt-4 pb-14 sm:px-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12 md:px-[6vw] md:pb-20">
        <motion.div {...FADE_IN} className="flex flex-col gap-7">
          <div>
            <div className="flex items-center gap-4">
              {!isWide && (
                <ChapterObject
                  chapter={chapter}
                  isActive
                  shared={sharedObject}
                  className="w-16 shrink-0 rounded-2xl shadow-lg sm:w-20"
                />
              )}
              <div className="min-w-0">
                <h2
                  id="chapter-detail-title"
                  className="font-display text-[2.25rem] leading-[1.02] tracking-tight sm:text-5xl xl:text-6xl"
                >
                  {chapter.company}
                </h2>
              </div>
            </div>
            {chapter.role !== chapter.company && (
              <p className="text-ink-soft mt-3 text-left text-base md:text-lg">
                {chapter.role}
                <span className="text-ink-soft tabular-nums">
                  {' · '}
                  {chapterPeriodText(chapter, t('common.present'), locale)}
                </span>
              </p>
            )}
            {(chapter.client ?? chapter.tag) && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {chapter.client && <ClientBadge client={chapter.client} />}
                <ChapterTag tag={chapter.tag} />
              </div>
            )}
          </div>
          <ImpactStatement chapter={chapter} />
          {chapter.personal || chapter.game ? (
            <p className="text-ink-soft max-w-xl text-lg leading-relaxed hyphens-auto md:text-justify">
              {chapter.story}
            </p>
          ) : (
            SECTION_ORDER.filter((type) => LEAD_SECTIONS.has(type)).map(renderSection)
          )}
        </motion.div>

        {isWide && (
          <div className="mx-auto w-[min(100%,44dvh)] self-start lg:sticky lg:top-24">
            <ChapterObject chapter={chapter} isActive shared={sharedObject} className="w-full" />
          </div>
        )}
      </div>

      <motion.div
        {...FADE_IN}
        className="detail-justify mx-auto flex max-w-4xl flex-col gap-16 px-6 pb-8 sm:px-8"
      >
        {chapter.game ? (
          <ArchitectureGame onOpenChapter={onOpen} />
        ) : chapter.aiStory ? (
          <AiChapterBody story={chapter.aiStory} />
        ) : chapter.personal ? (
          <PersonalChapterBody about={chapter.personal} />
        ) : (
          SECTION_ORDER.filter((type) => !LEAD_SECTIONS.has(type)).map(renderSection)
        )}
      </motion.div>

      <DetailNextTeaser
        chapter={chapters[index + 1]}
        sentinelRef={sentinelRef}
        onOpen={onOpen}
        onClose={onClose}
      />
    </>
  );
}
