'use client';

import { AnimatePresence, motion, useDragControls, type PanInfo } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useEffectEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { challengeActions, useOpenChallenge } from '@/features/journey/challenge-store';
import { ChapterObject } from '@/features/journey/components/chapter-object';
import { staggerItem } from '@/shared/motion/stagger';

/**
 * "El reto más fuerte" de una empresa contado como historia: situación, reto, qué hice,
 * resultado y aprendizaje. En móvil es una hoja que sube desde abajo (se cierra
 * arrastrándola); en escritorio, una ventana centrada.
 */
export function ChallengeDialog({
  chapters,
}: {
  readonly chapters: readonly Chapter[];
}): ReactNode {
  const t = useTranslations('challenge');
  const slug = useOpenChallenge();
  const chapter = chapters.find((item) => item.slug === slug);
  const challenge = chapter?.challenge;
  /** Solo se arrastra desde la parte superior, para no pelear con el scroll del contenido. */
  const drag = useDragControls();

  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    event.stopImmediatePropagation();
    challengeActions.close();
  });

  useEffect(() => {
    if (!challenge) return undefined;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const listener = (event: KeyboardEvent): void => {
      onKey(event);
    };
    window.addEventListener('keydown', listener, { capture: true });
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', listener, { capture: true });
    };
  }, [challenge]);

  if (typeof document === 'undefined') return null;

  const onDragEnd = (_: unknown, info: PanInfo): void => {
    if (info.offset.y > 120 || info.velocity.y > 600) challengeActions.close();
  };

  const steps = challenge
    ? [
        { label: t('situation'), text: challenge.situation },
        { label: t('obstacle'), text: challenge.obstacle },
      ]
    : [];

  return createPortal(
    <AnimatePresence>
      {chapter && challenge && (
        <motion.div
          key="challenge"
          data-lenis-prevent=""
          className="fixed inset-0 z-[66] flex items-end justify-center bg-black/40 backdrop-blur-[3px] md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={challengeActions.close}
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="challenge-title"
            onClick={(event) => {
              event.stopPropagation();
            }}
            className="bg-cream text-ink detail-justify relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[2rem] shadow-2xl md:rounded-[2rem]"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.7 }}
            dragListener={false}
            dragControls={drag}
            onDragEnd={onDragEnd}
          >
            <div
              className="touch-none"
              onPointerDown={(event) => {
                drag.start(event);
              }}
            >
              <span className="bg-ink/15 mx-auto mt-3 block h-1.5 w-10 shrink-0 rounded-full md:hidden" />
              <header className="flex items-center gap-4 px-6 pt-5 pb-4 md:px-10 md:pt-9">
                <ChapterObject
                  chapter={chapter}
                  isActive
                  shared={false}
                  className="w-12 shrink-0 rounded-xl"
                />
                <div className="min-w-0 flex-1">
                  <p className="eyebrow">{t('eyebrow', { company: chapter.company })}</p>
                  <h2
                    id="challenge-title"
                    className="font-display mt-2 text-2xl leading-tight tracking-tight text-balance md:text-3xl"
                  >
                    {challenge.title}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label={t('close')}
                  onClick={challengeActions.close}
                  className="hover:bg-surface grid size-11 shrink-0 place-items-center self-start rounded-full text-2xl leading-none"
                >
                  ×
                </button>
              </header>
            </div>

            <div className="overflow-y-auto overscroll-contain px-6 pb-[max(2rem,env(safe-area-inset-bottom))] md:px-10 md:pb-10">
              <ol className="border-ink/15 relative ml-2 flex flex-col gap-7 border-l pt-2 pl-6">
                {steps.map((step, index) => (
                  <motion.li key={step.label} {...staggerItem(index, 0.12)} className="relative">
                    <span className="bg-cream border-beige-deep absolute top-1 -left-[1.95rem] size-3.5 rounded-full border-2" />
                    <p className="eyebrow">{step.label}</p>
                    <p className="mt-2 text-[1.05rem] leading-relaxed">{step.text}</p>
                  </motion.li>
                ))}
                <motion.li {...staggerItem(2, 0.12)} className="relative">
                  <span className="bg-cream border-beige-deep absolute top-1 -left-[1.95rem] size-3.5 rounded-full border-2" />
                  <p className="eyebrow">{t('actions')}</p>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {challenge.actions.map((action) => (
                      <li key={action} className="flex gap-3 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="bg-beige-deep mt-2.5 size-1.5 shrink-0 rounded-full"
                        />
                        <span className="flex-1">{action}</span>
                      </li>
                    ))}
                  </ul>
                </motion.li>
                <motion.li {...staggerItem(3, 0.12)} className="relative">
                  <span className="bg-ink absolute top-1 -left-[1.95rem] size-3.5 rounded-full" />
                  <div className="bg-ink text-cream rounded-3xl p-5 md:p-6">
                    <p className="eyebrow text-cream/60">{t('result')}</p>
                    <p className="font-display mt-2 text-xl leading-snug md:text-2xl">
                      {challenge.result}
                    </p>
                  </div>
                </motion.li>
              </ol>
              <motion.p
                {...staggerItem(4, 0.12)}
                className="text-ink-soft border-ink/10 mt-8 border-t pt-5 text-base italic"
              >
                {t('lesson')}: {challenge.lesson}
              </motion.p>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
