'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useRef, useState, type ReactNode } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'limit';

/** Máximo de solicitudes por persona; el servidor aplica el mismo límite. */
const MAX_REQUESTS = 2;
const SENT_KEY = 'call-requests-sent';

function sentCount(): number {
  try {
    return Number(window.localStorage.getItem(SENT_KEY) ?? '0');
  } catch {
    return 0;
  }
}

function addSent(): void {
  try {
    window.localStorage.setItem(SENT_KEY, String(sentCount() + 1));
  } catch {
    // Sin almacenamiento: el servidor sigue limitando.
  }
}

/** Campo de texto del formulario. */
function Field({
  name,
  label,
  type = 'text',
  required = false,
  autoComplete,
}: {
  readonly name: string;
  readonly label: string;
  readonly type?: string;
  readonly required?: boolean;
  readonly autoComplete?: string;
}): ReactNode {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="text-cream/80">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        maxLength={160}
        className="border-cream/20 bg-cream/5 focus:border-beige text-cream placeholder:text-cream/40 min-h-12 w-full min-w-0 rounded-xl border px-4 text-base outline-none"
      />
    </label>
  );
}

/**
 * Bandeja de entrada: un reclutador deja sus datos para agendar una llamada.
 *
 * @remarks
 * Se envía a `/api/contact`. Si el envío no está configurado, ofrece el correo como respaldo.
 */
export function CallRequestForm({ email }: { readonly email: string }): ReactNode {
  const t = useTranslations('callRequest');
  const locale = useLocale();
  const [status, setStatus] = useState<Status>('idle');
  /** Momento en que se mostró el formulario: los bots lo envían al instante. */
  const startedAt = useRef(0);

  const onSubmit = async (form: HTMLFormElement): Promise<void> => {
    if (sentCount() >= MAX_REQUESTS) {
      setStatus('limit');
      return;
    }
    setStatus('sending');
    const data = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, locale, startedAt: startedAt.current }),
      });
      if (response.ok) {
        addSent();
        form.reset();
        setStatus('sent');
      } else {
        setStatus(response.status === 429 ? 'limit' : 'error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="bg-cream/5 border-cream/10 min-w-0 rounded-3xl border p-5 sm:p-6 md:p-8">
      <h3 className="font-display text-2xl">{t('title')}</h3>
      <p className="text-cream/70 mt-2 text-sm">{t('text')}</p>

      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <motion.p
            key="sent"
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-beige text-ink mt-6 rounded-2xl p-5 text-sm leading-relaxed"
          >
            {t('sent')}
          </motion.p>
        ) : (
          <motion.form
            key="form"
            exit={{ opacity: 0 }}
            onFocus={() => {
              if (startedAt.current === 0) startedAt.current = Date.now();
            }}
            onSubmit={(event) => {
              event.preventDefault();
              void onSubmit(event.currentTarget);
            }}
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <Field name="name" label={t('name')} required autoComplete="name" />
            <Field name="company" label={t('company')} autoComplete="organization" />
            <Field name="email" label={t('email')} type="email" required autoComplete="email" />
            <Field name="phone" label={t('phone')} type="tel" autoComplete="tel" />
            <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
              <span className="text-cream/80">{t('time')}</span>
              <select
                name="time"
                className="border-cream/20 bg-ink focus:border-beige text-cream min-h-12 w-full min-w-0 rounded-xl border px-4 text-base outline-none"
              >
                <option value={t('timeAny')}>{t('timeAny')}</option>
                <option value={t('timeMorning')}>{t('timeMorning')}</option>
                <option value={t('timeAfternoon')}>{t('timeAfternoon')}</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
              <span className="text-cream/80">{t('message')}</span>
              <textarea
                name="message"
                rows={3}
                maxLength={1000}
                className="border-cream/20 bg-cream/5 focus:border-beige text-cream w-full min-w-0 rounded-xl border px-4 py-3 text-base outline-none"
              />
            </label>
            <label className="text-cream/70 flex items-start gap-3 text-xs leading-relaxed sm:col-span-2">
              <input
                type="checkbox"
                name="consent"
                required
                className="accent-beige mt-0.5 size-4 shrink-0"
              />
              <span>{t('consent')}</span>
            </label>
            {/* Trampa para bots: los humanos no ven este campo. */}
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="bg-cream text-ink flex min-h-12 w-full items-center justify-center rounded-full px-6 font-medium transition disabled:opacity-60 sm:col-span-2"
            >
              {status === 'sending' ? t('sending') : t('submit')}
            </button>
            {status === 'limit' && (
              <p role="alert" className="text-beige text-sm sm:col-span-2">
                {t('limit')}
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="text-beige text-sm sm:col-span-2">
                {t.rich('error', {
                  mail: (chunks) => (
                    <a href={`mailto:${email}`} className="underline underline-offset-2">
                      {chunks}
                    </a>
                  ),
                })}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
