import type { ReactNode } from 'react';
import { SERVICE_LOGOS, type ServiceId } from '@/features/arch-game/arch-services';
import { cn } from '@/shared/utils/cn';

/** Íconos genéricos propios (no son logos de marca): trazos simples por tipo de servicio. */
const GLYPHS: Record<ServiceId, readonly [path: string, tone: string]> = {
  cloudflare: ['M6 15a4 4 0 0 1 .5-8 5 5 0 0 1 9.6 1.5A3.5 3.5 0 0 1 17.5 15z', '#e8893a'],
  cloudfront: [
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-9 9h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
    '#8a6bd8',
  ],
  awsWaf: ['M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z', '#d65a4a'],
  cloudflareWaf: [
    'M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6zm-3 9 2 2 4-4',
    '#e8893a',
  ],
  containers: ['M4 8l8-4 8 4-8 4zm0 0v8l8 4m0-8v8m8-12v8l-8 4', '#3d8bd6'],
  spot: ['M13 2 5 13h6l-1 9 8-11h-6z', '#d6a93d'],
  lambda: ['M6 20 11 10 8 4h3l9 16h-3l-5-9-3 9z', '#e0892f'],
  balancer: ['M12 4v16M5 8h14M5 8l-2 6h4zm14 0-2 6h4z', '#5a9b6e'],
  cache: [
    'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zm0 0v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6m-14 6c0 1.7 3.1 3 7 3s7-1.3 7-3',
    '#d64545',
  ],
  replica: ['M4 7h10v10H4zm6-4h10v10', '#6b8bd6'],
  dbSmall: [
    'M6 6c0-1.4 2.7-2.5 6-2.5s6 1.1 6 2.5-2.7 2.5-6 2.5S6 7.4 6 6zm0 0v8c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6',
    '#3d7bd6',
  ],
  dbMedium: [
    'M5 5c0-1.6 3.1-2.8 7-2.8s7 1.2 7 2.8-3.1 2.8-7 2.8S5 6.6 5 5zm0 0v10c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V5m-14 5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8',
    '#3d6bc6',
  ],
  dbLarge: [
    'M4 4.5C4 2.8 7.6 1.5 12 1.5s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v14c0 1.7 3.6 3 8 3s8-1.3 8-3v-14m-16 4.7c0 1.7 3.6 3 8 3s8-1.3 8-3m-16 4.7c0 1.7 3.6 3 8 3s8-1.3 8-3',
    '#2f5bb0',
  ],
  sqs: ['M3 7h18v10H3zm4 0v10m5-10v10m5-10v10', '#c9813a'],
  kafka: ['M7 5a2 2 0 1 1 0 .1zm0 14a2 2 0 1 1 0 .1zm10-7a2 2 0 1 1 0 .1zM7 7v10m0-5h8', '#555'],
};

/** Ícono del servicio: el logo oficial si lo agregaste, o un ícono genérico. */
export function ServiceIcon({
  id,
  className,
  solid = false,
}: {
  readonly id: ServiceId;
  readonly className?: string;
  /** Fondo blanco, para ponerlo sobre superficies oscuras. */
  readonly solid?: boolean;
}): ReactNode {
  const logo = SERVICE_LOGOS[id];
  if (logo) {
    return (
      <img src={logo} alt="" draggable={false} className={cn('size-8 object-contain', className)} />
    );
  }
  const [path, tone] = GLYPHS[id];
  return (
    <span
      aria-hidden="true"
      className={cn('grid size-8 shrink-0 place-items-center rounded-lg', className)}
      style={{ backgroundColor: solid ? '#fff' : `${tone}22`, color: tone }}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5 fill-none stroke-current stroke-[1.8]"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={path} />
      </svg>
    </span>
  );
}
