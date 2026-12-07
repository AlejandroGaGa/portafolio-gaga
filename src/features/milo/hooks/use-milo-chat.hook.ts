'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { MILO_DAILY_LIMIT } from '@/features/milo/milo.config';
import {
  buildContactFaq,
  isContactQuestion,
  type MiloFaq,
} from '@/features/milo/services/milo-knowledge';

/** Mensaje del chat. */
export interface MiloMessage {
  readonly id: number;
  readonly from: 'milo' | 'user';
  readonly text: string;
}

const STORAGE_KEY = 'milo-usage';

interface StoredUsage {
  readonly day: string;
  readonly remaining: number;
}

const today = (): string => new Date().toISOString().slice(0, 10);

function readRemaining(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const stored = raw ? (JSON.parse(raw) as StoredUsage) : null;
    return stored?.day === today() ? stored.remaining : MILO_DAILY_LIMIT;
  } catch {
    return MILO_DAILY_LIMIT;
  }
}

function saveRemaining(remaining: number): void {
  try {
    const value: StoredUsage = { day: today(), remaining };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Sin almacenamiento: el servidor sigue aplicando el límite.
  }
}

interface MiloApiResponse {
  readonly answer?: string;
  readonly remaining?: number;
  readonly error?: string;
}

/**
 * Estado del chat de Milo: mensajes, preguntas frecuentes y preguntas libres restantes.
 */
export interface MiloChat {
  readonly messages: readonly MiloMessage[];
  readonly remaining: number;
  readonly isThinking: boolean;
  readonly askFaq: (faq: MiloFaq) => void;
  readonly askFree: (question: string) => Promise<void>;
}

export function useMiloChat(): MiloChat {
  const t = useTranslations('milo');
  const locale = useLocale();
  const [messages, setMessages] = useState<readonly MiloMessage[]>([
    { id: 0, from: 'milo', text: t('welcome') },
  ]);
  const [remaining, setRemaining] = useState(readRemaining);
  const [isThinking, setThinking] = useState(false);

  const push = (from: MiloMessage['from'], text: string): void => {
    setMessages((list) => [...list, { id: list.length, from, text }]);
  };

  const updateRemaining = (value: number): void => {
    setRemaining(value);
    saveRemaining(value);
  };

  /** Pregunta frecuente: respuesta local, con una pausa breve para que se sienta natural. */
  const askFaq = (faq: MiloFaq): void => {
    push('user', faq.question);
    setThinking(true);
    window.setTimeout(() => {
      setThinking(false);
      push('milo', faq.answer);
    }, 650);
  };

  /** Pregunta libre: consulta a la IA y descuenta del límite diario. */
  const askFree = async (question: string): Promise<void> => {
    if (isContactQuestion(question)) {
      askFaq({ ...buildContactFaq(locale), question });
      return;
    }
    if (remaining <= 0) {
      push('milo', t('limit'));
      return;
    }
    push('user', question);
    setThinking(true);
    try {
      const response = await fetch('/api/milo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, locale }),
      });
      const data = (await response.json()) as MiloApiResponse;
      if (typeof data.remaining === 'number') updateRemaining(data.remaining);
      if (data.error === 'limit') push('milo', t('limit'));
      else push('milo', data.answer ?? t('error'));
    } catch {
      push('milo', t('error'));
    } finally {
      setThinking(false);
    }
  };

  return { messages, remaining, isThinking, askFaq, askFree };
}
