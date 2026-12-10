'use client';

import { motion } from 'motion/react';
import { useRef, useState, type ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';
import type { ArchGameCopy } from '@/content/arch-game';
import { LANE_ATTRIBUTE, laneTitle } from '@/features/arch-game/arch-board';
import { LANES, type LaneId, type Service } from '@/features/arch-game/arch-services';
import { ServiceIcon } from '@/features/arch-game/service-icon';

/** Busca la capa que quedó bajo el cursor al soltar. */
function laneAt(x: number, y: number): LaneId | null {
  for (const element of document.elementsFromPoint(x, y)) {
    const lane = element.closest(`[${LANE_ATTRIBUTE}]`)?.getAttribute(LANE_ATTRIBUTE);
    if (lane) return lane as LaneId;
  }
  return null;
}

/** Precio legible del servicio. */
export function priceLabel(service: Service, copy: ArchGameCopy, numberLocale: string): string {
  if (service.priceNote === 'usage') return copy.usageNote;
  const base = `USD ${(service.price ?? 0).toLocaleString(numberLocale)}${copy.perMonth}`;
  return service.priceNote === 'each' ? `${base} ${copy.eachNote}` : base;
}

/**
 * Paleta de servicios (escritorio): se arrastran a su capa del tablero. Si caen en otra capa,
 * regresan solos. Un clic también los coloca (teclado y accesibilidad).
 */
export function ArchPalette({
  copy,
  services,
  numberLocale,
  onDragLane,
  onDrop,
}: {
  readonly copy: ArchGameCopy;
  readonly services: readonly Service[];
  readonly numberLocale: string;
  readonly onDragLane: (lane: LaneId | null) => void;
  readonly onDrop: (service: Service) => void;
}): ReactNode {
  const dragged = useRef(false);
  // Mientras se arrastra, la paleta deja de recortar su contenido para que la cápsula flote encima.
  const [isDragging, setDragging] = useState(false);
  return (
    <div
      className={cn(
        'grid max-h-[calc(100dvh-9rem)] [scrollbar-width:thin] gap-3 pr-1 select-none',
        isDragging ? 'overflow-visible' : 'overflow-y-auto',
      )}
    >
      <p className="text-ink-soft text-xs font-semibold tracking-[0.18em] uppercase">
        {copy.paletteTitle}
      </p>
      {LANES.map((lane) => (
        <div key={lane} className="grid gap-1.5">
          <p className="text-ink-soft text-[11px] font-medium">{laneTitle(copy, lane)}</p>
          <div className="grid grid-cols-2 gap-1.5">
            {services
              .filter((service) => service.lane === lane)
              .map((service) => (
                <motion.button
                  key={service.id}
                  type="button"
                  drag
                  dragSnapToOrigin
                  dragElastic={0.9}
                  whileDrag={{
                    scale: 1.06,
                    zIndex: 50,
                    boxShadow: '0 18px 40px -12px rgb(0 0 0 / 0.35)',
                  }}
                  onDragStart={() => {
                    dragged.current = true;
                    setDragging(true);
                    onDragLane(service.lane);
                  }}
                  onDragEnd={(event) => {
                    onDragLane(null);
                    setDragging(false);
                    const point = 'clientX' in event ? event : null;
                    if (point && laneAt(point.clientX, point.clientY) === service.lane)
                      onDrop(service);
                    window.setTimeout(() => {
                      dragged.current = false;
                    }, 0);
                  }}
                  onClick={() => {
                    if (!dragged.current) onDrop(service);
                  }}
                  title={service.detail}
                  className="border-ink/15 bg-surface text-ink flex min-w-0 cursor-grab touch-none items-center gap-1.5 rounded-xl border py-1 pr-2 pl-1 text-left text-xs shadow-sm active:cursor-grabbing"
                >
                  <ServiceIcon id={service.id} className="size-7" />
                  <span className="grid min-w-0">
                    <span className="leading-tight font-semibold">{service.label}</span>
                    <span className="text-ink-soft text-[11px]">
                      {priceLabel(service, copy, numberLocale)}
                    </span>
                  </span>
                </motion.button>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
