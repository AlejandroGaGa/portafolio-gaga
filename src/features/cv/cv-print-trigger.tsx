'use client';

import { useTranslations } from 'next-intl';
import { useEffect, type ReactNode } from 'react';

/**
 * Abre el diálogo de impresión al cargar (para "Guardar como PDF") y muestra la barra
 * de acciones en pantalla; la barra no se imprime.
 */
export function CvPrintTrigger({ backHref }: { readonly backHref: string }): ReactNode {
  const t = useTranslations('cv');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      window.print();
    }, 700);
    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="bg-ink text-cream sticky top-0 z-10 flex items-center justify-center gap-2 px-3 py-2.5 text-sm sm:gap-3 sm:px-4 sm:py-3 print:hidden">
      <span className="text-cream/80 hidden sm:inline">{t('hint')}</span>
      <button
        type="button"
        onClick={() => {
          window.print();
        }}
        className="bg-cream text-ink min-h-10 rounded-full px-4 font-medium whitespace-nowrap sm:px-5"
      >
        <span className="sm:hidden">{t('printShort')}</span>
        <span className="hidden sm:inline">{t('print')}</span>
      </button>
      <a
        href={backHref}
        className="border-cream/40 min-h-10 rounded-full border px-4 leading-10 whitespace-nowrap sm:px-5"
      >
        <span className="sm:hidden">{t('backShort')}</span>
        <span className="hidden sm:inline">{t('back')}</span>
      </a>
    </div>
  );
}
