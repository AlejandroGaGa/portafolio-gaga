'use client';

import { AnimatePresence } from 'motion/react';
import type { ReactNode } from 'react';
import { MiloChatPanel } from '@/features/milo/components/milo-chat-panel';
import { miloActions, useMiloState } from '@/features/milo/milo-store';

/**
 * Chat de Milo. Milo vive en la barra de navegación ({@link MiloNavButton}); al cerrar el
 * chat vuelve ahí y avisa que está adentro.
 */
export function Milo(): ReactNode {
  const { isOpen } = useMiloState();
  return (
    <AnimatePresence>
      {isOpen && <MiloChatPanel key="milo-chat" onClose={miloActions.leave} />}
    </AnimatePresence>
  );
}
