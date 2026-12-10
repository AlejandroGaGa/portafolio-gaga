'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useState, type ReactNode } from 'react';
import type { Hobby } from '@/core/interfaces/hobby.interface';
import { HobbyBlock } from '@/features/journey/components/hobby-block';
import { HobbyIconGlyph } from '@/shared/components/hobby-icon-glyph';
import { cn } from '@/shared/utils/cn';

/**
 * Pasatiempos segmentados: una barra de pestañas con ícono y, debajo, solo el pasatiempo
 * elegido con sus fotos y videos. Evita una página larga de carruseles apilados.
 *
 * @remarks
 * El indicador activo se desliza entre pestañas y el contenido entra con un fundido;
 * en móvil la barra se desliza en horizontal.
 */
export function HobbyExplorer({ hobbies }: { readonly hobbies: readonly Hobby[] }): ReactNode {
  const t = useTranslations('about');
  const [activeId, setActiveId] = useState(hobbies[0]?.id ?? '');
  const active = hobbies.find((hobby) => hobby.id === activeId) ?? hobbies[0];
  const index = hobbies.findIndex((hobby) => hobby.id === active?.id);

  return (
    <div className="flex flex-col gap-8">
      <div
        role="tablist"
        aria-label={t('hobbiesTitle')}
        data-scroll-x=""
        className="-mx-6 flex [scrollbar-width:none] gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {hobbies.map((hobby) => {
          const isActive = hobby.id === active?.id;
          return (
            <button
              key={hobby.id}
              type="button"
              role="tab"
              id={`hobby-tab-${hobby.id}`}
              aria-selected={isActive}
              aria-controls="hobby-panel"
              onClick={() => {
                setActiveId(hobby.id);
              }}
              className={cn(
                'relative flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors',
                isActive ? 'text-cream' : 'text-ink-soft hover:text-ink',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="hobby-tab-indicator"
                  className="bg-ink absolute inset-0 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              {!isActive && <span className="border-ink/15 absolute inset-0 rounded-full border" />}
              <HobbyIconGlyph icon={hobby.icon} className="relative size-4" />
              <span className="relative whitespace-nowrap">{hobby.title}</span>
            </button>
          );
        })}
      </div>

      <div
        id="hobby-panel"
        role="tabpanel"
        aria-labelledby={active ? `hobby-tab-${active.id}` : undefined}
        className="relative"
      >
        <AnimatePresence mode="wait" initial={false}>
          {active && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <HobbyBlock hobby={active} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="lefty:flex-row-reverse lg:lefty:flex-row flex items-center justify-between gap-4">
        <span className="text-ink-soft text-xs tabular-nums">
          {index + 1} / {hobbies.length}
        </span>
        {hobbies.length > 1 && (
          <button
            type="button"
            onClick={() => {
              const next = hobbies[(index + 1) % hobbies.length];
              if (next) setActiveId(next.id);
            }}
            className="border-ink/15 hover:border-ink min-h-10 rounded-full border px-4 text-sm font-medium transition"
          >
            {t('nextHobby')}
          </button>
        )}
      </div>
    </div>
  );
}
