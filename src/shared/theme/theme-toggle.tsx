'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { setTheme, useTheme } from '@/shared/theme/theme-store';

/**
 * Botón de la barra para alternar entre modo claro y oscuro, con un giro al cambiar.
 */
export function ThemeToggle(): ReactNode {
  const t = useTranslations('theme');
  const theme = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      aria-label={isDark ? t('toLight') : t('toDark')}
      aria-pressed={isDark}
      onClick={() => {
        setTheme(isDark ? 'light' : 'dark');
      }}
      className="hover:bg-surface/60 grid size-11 place-items-center overflow-hidden rounded-xl transition"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.svg
          key={theme}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-5 fill-none stroke-current stroke-2"
          initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {isDark ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path
                d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                strokeLinecap="round"
              />
            </>
          ) : (
            <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" strokeLinejoin="round" />
          )}
        </motion.svg>
      </AnimatePresence>
    </button>
  );
}
