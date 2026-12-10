'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { MiloAvatar } from '@/features/milo/components/milo-avatar';
import { useMiloChat } from '@/features/milo/hooks/use-milo-chat.hook';
import { MILO_MAX_QUESTION } from '@/features/milo/milo.config';
import {
  buildMiloFaqs,
  buildMiloKeyQuestions,
  type MiloFaq,
} from '@/features/milo/services/milo-knowledge';
import { cn } from '@/shared/utils/cn';

/**
 * Ventana de chat con Milo: preguntas frecuentes gratis y preguntas libres limitadas.
 */
export function MiloChatPanel({ onClose }: { readonly onClose: () => void }): ReactNode {
  const t = useTranslations('milo');
  const locale = useLocale();
  const faqs = useMemo(() => buildMiloFaqs(locale), [locale]);
  const keyQuestions = useMemo(() => buildMiloKeyQuestions(locale), [locale]);
  const [showKey, setShowKey] = useState(false);
  const { messages, remaining, isThinking, askFaq, askFree } = useMiloChat();
  const [draft, setDraft] = useState('');
  const listRef = useRef<HTMLOListElement>(null);
  const asked = new Set(messages.filter((m) => m.from === 'user').map((m) => m.text));
  const pending = faqs.filter((faq) => !asked.has(faq.question));
  const attributes = { 'data-lenis-prevent': '', 'data-scroll-x': '' };

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages.length, isThinking]);

  const onSubmit = (event: { preventDefault: () => void }): void => {
    event.preventDefault();
    const question = draft.trim();
    if (!question || isThinking) return;
    setDraft('');
    void askFree(question);
  };

  return (
    <motion.section
      {...attributes}
      role="dialog"
      aria-label={t('name')}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
      className="bg-cream sm:border-surface/70 fixed inset-0 z-[60] flex flex-col sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(36rem,calc(100dvh-3rem))] sm:w-[23rem] sm:overflow-hidden sm:rounded-3xl sm:border sm:shadow-2xl"
    >
      <header className="bg-ink text-cream flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <MiloAvatar className="ring-beige-deep size-11 ring-2" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg leading-tight">{t('name')}</p>
          <p className="text-cream/70 flex items-center gap-1.5 text-xs">
            <span className="bg-beige-deep size-1.5 rounded-full" />
            {t('role')}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('close')}
          className="hover:bg-surface/10 grid size-11 place-items-center rounded-full text-2xl"
        >
          ×
        </button>
      </header>

      <ol
        ref={listRef}
        className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-4"
      >
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.li
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn('flex items-end gap-2', message.from === 'user' && 'justify-end')}
            >
              {message.from === 'milo' && <MiloAvatar className="size-7" />}
              <p
                className={cn(
                  'max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                  message.from === 'milo'
                    ? 'text-ink bg-surface rounded-bl-md shadow-sm'
                    : 'bg-ink text-cream rounded-br-md',
                )}
              >
                <LinkifiedText text={message.text} />
              </p>
            </motion.li>
          ))}
          {isThinking && (
            <motion.li
              key="thinking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-end gap-2"
              aria-label={t('thinking')}
            >
              <MiloAvatar className="size-7" />
              <span className="bg-surface flex gap-1 rounded-2xl rounded-bl-md px-4 py-3.5 shadow-sm">
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    className="bg-ink/50 size-1.5 rounded-full"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: dot * 0.15 }}
                  />
                ))}
              </span>
            </motion.li>
          )}
        </AnimatePresence>
      </ol>

      <div className="border-ink/10 border-t px-4 pt-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-ink-soft text-[0.7rem] font-semibold tracking-[0.15em] uppercase">
            {t('suggested')}
          </p>
          <button
            type="button"
            aria-expanded={showKey}
            onClick={() => {
              setShowKey((value) => !value);
            }}
            className="bg-ink text-cream flex min-h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-medium whitespace-nowrap transition hover:opacity-90"
          >
            {showKey ? t('hideKey') : t('showKey')}
            <motion.span animate={{ rotate: showKey ? 180 : 0 }} aria-hidden="true">
              ▾
            </motion.span>
          </button>
        </div>
        <AnimatePresence initial={false} mode="wait">
          {showKey ? (
            <motion.div
              key="all"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="flex max-h-48 flex-wrap gap-2 overflow-y-auto overscroll-contain pb-1">
                {keyQuestions.map((faq) => (
                  <FaqChip
                    key={faq.question}
                    faq={faq}
                    isAsked={asked.has(faq.question)}
                    disabled={isThinking}
                    onAsk={(item) => {
                      setShowKey(false);
                      askFaq(item);
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            pending.length > 0 && (
              <motion.div
                key="quick"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex [scrollbar-width:none] gap-2 overflow-x-auto pb-1"
              >
                {pending.map((faq) => (
                  <FaqChip key={faq.question} faq={faq} disabled={isThinking} onAsk={askFaq} />
                ))}
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>

      <form onSubmit={onSubmit} className="px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="border-ink/15 focus-within:border-ink/40 bg-surface flex items-center gap-2 rounded-full border p-1 pl-4">
          <input
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
            }}
            maxLength={MILO_MAX_QUESTION}
            disabled={remaining <= 0}
            placeholder={t('placeholder')}
            aria-label={t('placeholder')}
            className="placeholder:text-ink/40 min-w-0 flex-1 bg-transparent py-2 text-base outline-none sm:text-sm"
          />
          <button
            type="submit"
            disabled={!draft.trim() || isThinking || remaining <= 0}
            aria-label={t('send')}
            className="bg-ink text-cream grid size-10 shrink-0 place-items-center rounded-full transition disabled:opacity-30"
          >
            <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
              <path d="M3 11.5 21 3l-8.5 18-2-7.5z" />
            </svg>
          </button>
        </div>
        <p className="text-ink-soft mt-2 text-center text-[0.7rem]">
          {t('remaining', { count: remaining })}
        </p>
      </form>
    </motion.section>
  );
}

interface FaqChipProps {
  readonly faq: MiloFaq;
  readonly disabled: boolean;
  readonly isAsked?: boolean;
  readonly onAsk: (faq: MiloFaq) => void;
}

function FaqChip({ faq, disabled, isAsked = false, onAsk }: FaqChipProps): ReactNode {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        onAsk(faq);
      }}
      className={cn(
        'border-ink/15 hover:border-ink/40 bg-surface shrink-0 rounded-full border px-3 py-2 text-left text-xs font-medium transition disabled:opacity-50',
        isAsked && 'text-ink-soft bg-surface/60',
      )}
    >
      {faq.question}
    </button>
  );
}

/** Convierte correos y URLs del mensaje en enlaces tocables. */
function LinkifiedText({ text }: { readonly text: string }): ReactNode {
  const parts = text.split(/(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.]+)/g);
  return parts.map((part, index) => {
    const isUrl = /^https?:\/\//.test(part);
    const isEmail = !isUrl && /^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part);
    if (!isUrl && !isEmail) return part;
    const label = isUrl ? 'LinkedIn' : part;
    return (
      <a
        key={index}
        href={isUrl ? part : `mailto:${part}`}
        target={isUrl ? '_blank' : undefined}
        rel={isUrl ? 'noopener noreferrer' : undefined}
        className="font-semibold underline underline-offset-2"
      >
        {label}
      </a>
    );
  });
}
