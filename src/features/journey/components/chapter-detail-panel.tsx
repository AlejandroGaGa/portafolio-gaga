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
import { ClientBadge } from '@/features/journey/components/client-badge';
import { PersonalChapterBody } from '@/features/journey/components/personal-chapter-body';
import { ImpactStatement } from '@/features/journey/components/impact-statement';
import {
  LEAD_SECTIONS,
  SECTION_ORDER,
  SECTION_RENDERERS,
} from '@/features/journey/registry/section-renderers';
import { Reveal } from '@/shared/components/reveal';
import { useChapterLabel } from '@/features/journey/hooks/use-chapter-label.hook';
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
  const chapterLabel = useChapterLabel(chapters);
  const chapter = chapters[index];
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

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 pt-4 pb-14 sm:px-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12 md:px-[6vw] md:pb-20">
        <motion.div {...FADE_IN} className="flex flex-col gap-7">
          <div>
            <p className="eyebrow">{chapterLabel(index)}</p>
            <h2
              id="chapter-detail-title"
              className="font-display mt-4 text-[2.75rem] leading-[1.02] tracking-tight sm:text-5xl xl:text-6xl"
            >
              {chapter.company}
            </h2>
            <p className="text-ink-soft mt-3 text-base md:text-lg">
              {chapter.role}
              <span className="text-ink-soft tabular-nums">
                {' · '}
                {chapterPeriodText(chapter, t('common.present'), locale)}
              </span>
            </p>
            {chapter.client && <ClientBadge client={chapter.client} className="mt-3" />}
          </div>
          <ImpactStatement chapter={chapter} />
          {chapter.personal ? (
            <p className="text-ink-soft max-w-xl text-justify text-lg leading-relaxed hyphens-auto">
              {chapter.story}
            </p>
          ) : (
            SECTION_ORDER.filter((type) => LEAD_SECTIONS.has(type)).map(renderSection)
          )}
        </motion.div>

        <div className="order-first mx-auto w-28 self-start sm:w-32 md:order-none md:w-[min(100%,44dvh)] lg:sticky lg:top-24">
          <ChapterObject chapter={chapter} isActive shared={sharedObject} className="w-full" />
        </div>
      </div>

      <motion.div {...FADE_IN} className="mx-auto flex max-w-4xl flex-col gap-16 px-6 pb-8 sm:px-8">
        {chapter.personal ? (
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
