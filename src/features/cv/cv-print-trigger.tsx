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
    <div className="bg-ink text-cream sticky top-0 z-10 flex flex-wrap items-center justify-center gap-3 px-4 py-3 text-sm print:hidden">
      <span className="text-cream/80">{t('hint')}</span>
      <button
        type="button"
        onClick={() => {
          window.print();
        }}
        className="bg-cream text-ink min-h-10 rounded-full px-5 font-medium"
      >
        {t('print')}
      </button>
      <a href={backHref} className="border-cream/40 min-h-10 rounded-full border px-5 leading-10">
        {t('back')}
      </a>
    </div>
  );
}
