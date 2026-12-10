'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, type ReactNode } from 'react';
import type { ArchGameCopy } from '@/content/arch-game';
import { laneTitle } from '@/features/arch-game/arch-board';
import { priceLabel } from '@/features/arch-game/arch-palette';
import type { Board, LaneId, Service } from '@/features/arch-game/arch-services';
import { ServiceIcon } from '@/features/arch-game/service-icon';
import { cn } from '@/shared/utils/cn';

/** Vibración corta al colocar una pieza (si el dispositivo la soporta). */
export function tick(): void {
  try {
    navigator.vibrate(12);
  } catch {
    // Sin vibración.
  }
}

/**
 * Selector de servicios para una capa: hoja inferior en celular (tarjetas grandes que se
 * deslizan de lado) y ventana centrada en escritorio.
 */
export function ArchPickerSheet({
  copy,
  lane,
  board,
  services,
  numberLocale,
  onSelect,
  onClose,
}: {
  readonly copy: ArchGameCopy;
  readonly lane: LaneId | null;
  readonly board: Board;
  readonly services: readonly Service[];
  readonly numberLocale: string;
  readonly onSelect: (service: Service) => void;
  readonly onClose: () => void;
}): ReactNode {
  useEffect(() => {
    if (!lane) return undefined;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [lane, onClose]);

  const isOn = (service: Service): boolean =>
    service.lane === 'extras'
      ? board.extras.includes(service.id)
      : board[service.lane] === service.id;

  return (
    <AnimatePresence>
      {lane && (
        <motion.div
          key="sheet"
          className="fixed inset-0 z-[70] flex items-end justify-center lg:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label={copy.done}
            onClick={onClose}
            className="absolute inset-0 bg-black/40"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={laneTitle(copy, lane)}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90) onClose();
            }}
            className="bg-cream relative w-full max-w-2xl rounded-t-[2rem] pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl lg:rounded-[2rem]"
          >
            <span
              aria-hidden="true"
              className="bg-ink/15 mx-auto block h-1.5 w-10 rounded-full lg:hidden"
            />
            <div className="flex items-center justify-between px-6 pt-3">
              <p className="text-lg font-semibold">{laneTitle(copy, lane)}</p>
              <button
                type="button"
                onClick={onClose}
                className="bg-ink text-cream min-h-10 rounded-full px-5 text-sm font-medium"
              >
                {copy.done}
              </button>
            </div>
            <ul className="flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto px-6 pt-4 pb-2 [&::-webkit-scrollbar]:hidden">
              {services
                .filter((service) => service.lane === lane)
                .map((service) => {
                  const selected = isOn(service);
                  return (
                    <li key={service.id} className="w-[72%] max-w-60 shrink-0 snap-center">
                      <motion.button
                        type="button"
                        aria-pressed={selected}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          tick();
                          onSelect(service);
                        }}
                        className={cn(
                          'flex h-full min-h-40 w-full flex-col items-start gap-3 rounded-3xl border-2 p-5 text-left transition-colors',
                          selected
                            ? 'border-ink bg-ink text-cream'
                            : 'border-ink/15 bg-surface text-ink',
                        )}
                      >
                        <ServiceIcon
                          id={service.id}
                          className={cn('size-11', selected && 'bg-white/90')}
                        />
                        <span className="text-base font-semibold">
                          {selected ? '✓ ' : ''}
                          {service.label}
                        </span>
                        <span
                          className={cn(
                            'text-xs leading-snug',
                            selected ? 'text-cream/75' : 'text-ink-soft',
                          )}
                        >
                          {service.detail}
                        </span>
                        <span
                          className={cn(
                            'mt-auto text-sm font-semibold',
                            selected ? 'text-cream' : 'text-ink',
                          )}
                        >
                          {priceLabel(service, copy, numberLocale)}
                        </span>
                      </motion.button>
                    </li>
                  );
                })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
