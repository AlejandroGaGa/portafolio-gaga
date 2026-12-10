'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useLocale } from 'next-intl';
import { useId, useState, type ReactNode } from 'react';
import { BUILT_WITH } from '@/content/built-with';
import { Locale } from '@/core/enums/locale.enum';

/**
 * "Zona de chismosos": un expediente que se abre y cuenta con qué está hecho el portafolio.
 */
export function BuiltWithSection(): ReactNode {
  const locale = useLocale();
  const copy = BUILT_WITH[locale === Locale.EN ? 'en' : 'es'];
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <section
      aria-labelledby={`${panelId}-title`}
      className="mx-auto max-w-3xl px-6 pb-40 sm:px-8 lg:pb-32"
    >
      <div className="border-ink/20 rounded-3xl border-2 border-dashed p-6 text-center sm:p-8">
        <p className="eyebrow justify-center">{copy.eyebrow}</p>
        <h2 id={`${panelId}-title`} className="text-ink mt-3 text-2xl font-medium sm:text-3xl">
          {copy.title}
        </h2>
        <p className="text-ink-soft mt-2">{copy.teaser}</p>
        <motion.button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => {
            setIsOpen((value) => !value);
          }}
          whileTap={{ scale: 0.96 }}
          animate={isOpen ? { rotate: 0 } : { rotate: [0, -2, 2, -2, 0] }}
          transition={isOpen ? {} : { duration: 0.6, repeat: Infinity, repeatDelay: 3.5 }}
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border-2 border-[#141210] bg-[#e6d7bf] px-6 font-medium text-[#141210] transition-colors hover:bg-[#d9c4a2]"
        >
          {isOpen ? copy.close : copy.open}
        </motion.button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              key="file"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="relative mt-8 rounded-2xl bg-[#141210] p-6 text-left text-[#f4efe6] sm:p-8">
                <motion.span
                  initial={{ scale: 2.2, opacity: 0, rotate: -18 }}
                  animate={{ scale: 1, opacity: 1, rotate: -8 }}
                  transition={{ delay: 0.25, type: 'spring', stiffness: 260, damping: 14 }}
                  className="absolute -top-3 right-4 rounded-md border-2 border-[#e05a47] bg-[#141210] px-2 py-0.5 text-[11px] font-semibold tracking-widest text-[#e05a47] uppercase"
                >
                  {copy.stamp}
                </motion.span>
                <ul className="grid gap-4 font-mono text-sm sm:grid-cols-2">
                  {copy.items.map((item, index) => (
                    <motion.li
                      key={item.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + index * 0.05 }}
                    >
                      <span className="text-[#c8aa7f]">&gt; </span>
                      <span className="font-semibold">{item.name}</span>
                      <span className="mt-0.5 block font-sans text-[13px] leading-relaxed text-[#f4efe6]/70">
                        {item.note}
                      </span>
                    </motion.li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-white/10 pt-4 text-center text-sm text-[#f4efe6]/70">
                  {copy.signoff}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
