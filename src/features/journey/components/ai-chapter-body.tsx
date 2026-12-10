'use client';

import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { AiStory } from '@/core/interfaces/ai-story.interface';
import { SectionLabel } from '@/features/journey/components/sections/section-label';
import { Reveal } from '@/shared/components/reveal';
import { staggerItem } from '@/shared/motion/stagger';

/**
 * Cuerpo del capítulo de IA: herramientas, el caso principal (problema, solución y
 * resultado) y cómo la uso con mi equipo.
 */
export function AiChapterBody({ story }: { readonly story: AiStory }): ReactNode {
  const t = useTranslations('ai');

  return (
    <div className="flex flex-col gap-16">
      <Reveal>
        <SectionLabel>{t('tools')}</SectionLabel>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
          {story.tools.map((tool, index) => (
            <motion.li
              key={tool.name}
              {...staggerItem(index, 0.1)}
              className="border-ink/15 border-t pt-4"
            >
              <p className="font-display text-3xl tracking-tight">{tool.name}</p>
              <p className="text-ink-soft mt-2 leading-snug">{tool.use}</p>
            </motion.li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <SectionLabel>{t('case')}</SectionLabel>
        <h3 className="font-display text-2xl leading-tight tracking-tight text-balance md:text-3xl">
          {story.caseTitle}
        </h3>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow">{t('problem')}</p>
            <ul className="mt-4 flex flex-col gap-3">
              {story.problems.map((item, index) => (
                <motion.li
                  key={item}
                  {...staggerItem(index)}
                  className="flex gap-3 leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="border-ink/40 mt-2 size-2 shrink-0 rounded-full border"
                  />
                  <span className="flex-1">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">{t('solution')}</p>
            <ol className="border-beige-deep mt-4 flex flex-col gap-3 border-l pl-5">
              {story.solution.map((item, index) => (
                <motion.li key={item} {...staggerItem(index)} className="relative leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="bg-beige-deep absolute top-2.5 -left-[1.42rem] size-2 rounded-full"
                  />
                  {item}
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
        <motion.div
          {...staggerItem(0)}
          className="bg-ink text-cream mt-10 rounded-[2rem] p-7 md:p-9"
        >
          <p className="eyebrow text-cream/60">{t('outcome')}</p>
          <p className="font-display mt-3 text-xl leading-snug md:text-2xl">{story.outcome}</p>
        </motion.div>
      </Reveal>

      <Reveal>
        <SectionLabel>{t('team')}</SectionLabel>
        <ul className="grid gap-x-8 gap-y-7 md:grid-cols-2">
          {story.practices.map((practice, index) => (
            <motion.li
              key={practice.title}
              {...staggerItem(index, 0.1)}
              className="border-ink/15 border-t pt-4"
            >
              <p className="font-display text-xl">{practice.title}</p>
              <p className="text-ink-soft mt-2 leading-relaxed">{practice.description}</p>
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
