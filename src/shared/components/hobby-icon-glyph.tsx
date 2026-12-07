import type { ReactNode } from 'react';
import { HobbyIcon } from '@/core/enums/hobby-icon.enum';

/** Trazos de cada ícono (línea de 24 × 24). */
const PATHS: Readonly<Record<HobbyIcon, ReactNode>> = {
  [HobbyIcon.GUITAR]: (
    <>
      <path d="m15 4 5 5" />
      <path d="M17.5 6.5 11 13" />
      <path d="M10.5 9.5c-2-1-4.5-.5-6 1-2 2-1.8 5.6.4 7.8s5.8 2.4 7.8.4c1.5-1.5 2-4 1-6" />
      <circle cx="9" cy="15" r="1.2" />
    </>
  ),
  [HobbyIcon.SKATEBOARD]: (
    <>
      <path d="M3 11h18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
      <circle cx="7" cy="16.5" r="1.5" />
      <circle cx="17" cy="16.5" r="1.5" />
    </>
  ),
  [HobbyIcon.CODE]: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  [HobbyIcon.ROAD]: <path d="M8 3 4 21M16 3l4 18M12 5v2M12 10v3M12 16v3" />,
  [HobbyIcon.FOOD]: <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1.5-3 4-3 7h3v11" />,
  [HobbyIcon.VIDEO]: (
    <>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="m16 10 5-3v10l-5-3" />
    </>
  ),
  [HobbyIcon.PAW]: (
    <>
      <circle cx="6" cy="10" r="1.8" />
      <circle cx="9.5" cy="5.8" r="1.8" />
      <circle cx="14.5" cy="5.8" r="1.8" />
      <circle cx="18" cy="10" r="1.8" />
      <path d="M12 11c-3 0-5.5 4-5.5 6.5 0 1.8 1.6 2.5 3 2 1-.4 1.6-.6 2.5-.6s1.5.2 2.5.6c1.4.5 3-.2 3-2C17.5 15 15 11 12 11z" />
    </>
  ),
};

/**
 * Ícono de línea para un pasatiempo (decorativo).
 */
export function HobbyIconGlyph({
  icon,
  className = 'size-8',
}: {
  readonly icon: HobbyIcon;
  readonly className?: string;
}): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${className} fill-none stroke-current stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]`}
    >
      {PATHS[icon]}
    </svg>
  );
}
