'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useState, type ReactNode } from 'react';
import { MiloChatPanel } from '@/features/milo/components/milo-chat-panel';
import { MiloBubble, MiloFigure } from '@/features/milo/components/milo-figure';
import { useMiloSchedule, type MiloSide } from '@/features/milo/hooks/use-milo-schedule.hook';
import { miloActions, useMiloState } from '@/features/milo/milo-store';
import { cn } from '@/shared/utils/cn';

/** Tiempo (ms) que Milo dice su despedida antes de salir volando a la barra. */
const FAREWELL_MS = 1700;

function cornerClass(side: MiloSide): string {
  return side === 'left' ? 'left-2 flex-row-reverse sm:left-6' : 'right-2 sm:right-6';
}

/**
 * Milo, el asistente del portafolio: aparece al azar por una esquina, saluda y abre el chat.
 *
 * @remarks
 * Al cerrarlo se despide con una broma y vuela a esconderse en la barra de navegación.
 */
export function Milo(): ReactNode {
  const t = useTranslations('milo');
  const greetings = t.raw('greetings') as readonly string[];
  const farewells = t.raw('farewell') as readonly string[];
  const { isOpen, home, isLeaving, music } = useMiloState();
  /** No se asoma mientras ofrece la música, para no encimar dos mensajes. */
  const isBusy = isOpen || isLeaving || music === 'offered';
  const peek = useMiloSchedule(!isBusy && home === 'roaming', greetings.length);
  const [farewell] = useState(() => Math.floor(Math.random() * farewells.length));

  return (
    <>
      <AnimatePresence>
        {peek && !isOpen && !isLeaving && (
          <motion.div
            key={peek.id}
            className={cn(
              'fixed bottom-0 z-[55] flex items-end gap-1 print:hidden',
              cornerClass(peek.side),
            )}
            initial={{ y: '110%', rotate: peek.side === 'left' ? 12 : -12 }}
            animate={{ y: '18%', rotate: 0 }}
            exit={{ y: '115%', transition: { duration: 0.45, ease: 'easeIn' } }}
            transition={{ type: 'spring', stiffness: 170, damping: 15 }}
          >
            <MiloBubble side={peek.side}>
              <button type="button" onClick={miloActions.open} className="text-left">
                {greetings[peek.greeting]}
              </button>
              <button
                type="button"
                aria-label={t('dismiss')}
                onClick={miloActions.leave}
                className="bg-ink text-cream absolute -top-2 -right-2 grid size-6 place-items-center rounded-full text-xs"
              >
                ×
              </button>
            </MiloBubble>
            <MiloFigure
              mirrored={peek.side === 'left'}
              label={t('open')}
              onClick={miloActions.open}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isLeaving && <Farewell key="farewell" text={farewells[farewell] ?? ''} />}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && <MiloChatPanel key="milo-chat" onClose={miloActions.leave} />}
      </AnimatePresence>
    </>
  );
}

/** Despedida: Milo dice algo gracioso y sale volando hacia la barra de navegación. */
function Farewell({ text }: { readonly text: string }): ReactNode {
  const [isFlying, setFlying] = useState(false);

  return (
    <motion.div
      className="pointer-events-none fixed right-2 bottom-0 z-[55] flex items-end gap-1 sm:right-6"
      style={{ transformOrigin: '100% 100%' }}
      initial={{ y: '110%' }}
      animate={
        isFlying
          ? { y: '-82dvh', x: '-4vw', scale: 0.18, rotate: 360, opacity: 0.2 }
          : { y: '18%', x: 0, scale: 1, rotate: 0, opacity: 1 }
      }
      transition={
        isFlying
          ? { duration: 0.85, ease: [0.5, 0, 0.75, 0] }
          : { type: 'spring', stiffness: 170, damping: 15 }
      }
      onAnimationComplete={() => {
        if (isFlying) {
          miloActions.arriveAtNav();
          return;
        }
        window.setTimeout(() => {
          setFlying(true);
        }, FAREWELL_MS);
      }}
    >
      {!isFlying && <MiloBubble side="right">{text}</MiloBubble>}
      <MiloFigure />
    </motion.div>
  );
}
