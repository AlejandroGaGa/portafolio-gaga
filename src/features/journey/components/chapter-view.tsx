'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { ChapterCover } from '@/features/journey/components/chapter-cover';
import { CHAPTER_INDEX_ATTRIBUTE } from '@/features/journey/hooks/use-active-chapter.hook';
import { LEADERSHIP_STAGES } from '@/features/journey/registry/career-stages';
import { SECTION_ORDER, SECTION_RENDERERS } from '@/features/journey/registry/section-renderers';
import { PersonalChapterBody } from '@/features/journey/components/personal-chapter-body';
import { cn } from '@/shared/utils/cn';

/**
 * Props de {@link ChapterView}.
 */
interface ChapterViewProps {
  readonly chapter: Chapter;
  readonly index: number;
  /** Texto de número de capítulo ("Capítulo 0", "Capítulo 2 de 5"). */
  readonly label: string;
  readonly isActive: boolean;
}

/**
 * Capítulo completo en celular y tableta: portada y secciones registradas, con ancho de lectura.
 *
 * @remarks
 * Las secciones se resuelven con `SECTION_RENDERERS`; agregar una no modifica este archivo.
 */
export function ChapterView({ chapter, index, label, isActive }: ChapterViewProps): ReactNode {
  const isLeadership = LEADERSHIP_STAGES.has(chapter.stage);
  const attributes = { [CHAPTER_INDEX_ATTRIBUTE]: index };

  return (
    <section
      id={chapter.slug}
      aria-labelledby={`${chapter.slug}-title`}
      {...attributes}
      className={cn(
        'mx-auto flex max-w-2xl scroll-mt-20 flex-col gap-10 px-5 py-16 sm:px-8 sm:py-20',
        index > 0 && 'border-ink/10 border-t',
        isLeadership && 'sm:pb-28',
      )}
    >
      <div id={`${chapter.slug}-title`}>
        <ChapterCover chapter={chapter} label={label} isActive={isActive} />
      </div>

      {chapter.personal ? (
        <PersonalChapterBody about={chapter.personal} />
      ) : (
        <div className="flex flex-col gap-10">
          {SECTION_ORDER.map((type) => {
            const Section = SECTION_RENDERERS[type];
            return (
              <motion.div
                key={type}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <Section chapter={chapter} />
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
