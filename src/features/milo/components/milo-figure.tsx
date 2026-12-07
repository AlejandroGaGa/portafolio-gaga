'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

/**
 * Cuerpo de Milo con su animación de reposo (flota y se balancea).
 */
export function MiloFigure({
  mirrored = false,
  onClick,
  label,
}: {
  readonly mirrored?: boolean;
  readonly onClick?: () => void;
  readonly label?: string;
}): ReactNode {
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      tabIndex={onClick ? 0 : -1}
      className="relative block w-28 cursor-pointer drop-shadow-xl sm:w-36"
      style={{ transformOrigin: '50% 100%' }}
      animate={{ y: [0, -8, 0], rotate: [0, -3, 3, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
    >
      <Image
        src="/images/milo/milo.webp"
        alt=""
        width={500}
        height={640}
        sizes="144px"
        className={cn('h-auto w-full', mirrored && '-scale-x-100')}
      />
    </motion.button>
  );
}

/** Globo de diálogo de Milo. */
export function MiloBubble({
  side,
  children,
}: {
  readonly side: 'left' | 'right';
  readonly children: ReactNode;
}): ReactNode {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ delay: 0.45, type: 'spring', stiffness: 260, damping: 18 }}
      className={cn(
        'relative mb-28 max-w-[14rem] rounded-2xl bg-white px-4 py-3 text-sm leading-snug shadow-xl sm:mb-36',
        side === 'left' ? 'rounded-bl-sm' : 'rounded-br-sm',
      )}
    >
      {children}
    </motion.div>
  );
}
