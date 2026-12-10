'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

const RELATIONS = [
  'Fui parte de su equipo',
  'Fue mi compañero',
  'Fue mi líder',
  'Fui su jefe/a',
  'Cliente o colaborador externo',
] as const;

const inputClass =
  'border-beige-deep/60 bg-surface text-ink w-full rounded-2xl border px-4 py-3 text-[15px] outline-none focus:border-ink';

/** Frases listas para tocar; se agregan al texto y se pueden editar. */
const QUICK_PHRASES = [
  'Es un líder que da confianza y respalda a su equipo.',
  'Explica con paciencia y ayuda a crecer a los demás.',
  'Resuelve problemas técnicos difíciles con calma.',
  'Toma buenas decisiones de arquitectura y de nube.',
  'Cumple lo que promete y comunica con claridad.',
  'Es directo y honesto, siempre con respeto.',
  'Programa con calidad y cuida los detalles.',
  'Hace que el equipo se sienta escuchado.',
  'Mejoró nuestros procesos y la forma de trabajar.',
  'Lo volvería a elegir para trabajar en equipo.',
] as const;

/** Frases intermedias: reconocen lo bueno y señalan algo por mejorar. */
const MIDDLE_PHRASES = [
  'Buen compañero, aunque a veces podía delegar más.',
  'Técnicamente sólido; la comunicación podía ser más frecuente.',
  'Cumple, aunque en ocasiones se carga de demasiado trabajo.',
  'Es directo; a veces convenía suavizar un poco el mensaje.',
  'Trabajamos poco tiempo juntos, pero la experiencia fue positiva.',
  'Buen líder en lo técnico; puede crecer en documentar decisiones.',
  'Correcto en general, sin nada negativo que destacar.',
] as const;

const PHRASE_GROUPS = [
  { title: 'Lo que destacarías', phrases: QUICK_PHRASES },
  { title: 'Respuestas intermedias', phrases: MIDDLE_PHRASES },
] as const;

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'limit';

/** TEMPORAL: formulario de recomendación (sin cuenta; se envía por correo). */
export function RecommendForm(): ReactNode {
  const [startedAt] = useState(() => Date.now());
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState<Status>('idle');
  const [hint, setHint] = useState('');
  const [body, setBody] = useState('');

  const togglePhrase = (phrase: string): void => {
    setBody((current) =>
      current.includes(phrase)
        ? current
            .replace(phrase, '')
            .replace(/\s{2,}/g, ' ')
            .trim()
        : `${current.trim()} ${phrase}`.trim(),
    );
  };

  async function submit(event: React.SyntheticEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string): string => {
      const value = form.get(key);
      return typeof value === 'string' ? value.trim() : '';
    };
    const data = Object.fromEntries(
      ['name', 'role', 'relation', 'linkedin', 'text', 'website'].map((key) => [key, text(key)]),
    );
    if (!rating) {
      setHint('Elige una calificación.');
      return;
    }
    if (text('name').length < 2) {
      setHint('Escribe tu nombre.');
      return;
    }
    if (text('text').length < 10) {
      setHint('Escribe unas líneas de recomendación.');
      return;
    }
    setHint('');
    setStatus('sending');
    const response = await fetch('/api/recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, rating, startedAt }),
    }).catch(() => null);
    setStatus(response?.ok ? 'sent' : response?.status === 429 ? 'limit' : 'error');
  }

  if (status === 'sent') {
    return (
      <div className="border-beige-deep/60 bg-surface mt-10 rounded-3xl border p-8 text-center">
        <p className="text-ink text-xl font-medium">¡Gracias! 🙌</p>
        <p className="text-ink-soft mt-2">Tu recomendación ya me llegó. De verdad lo aprecio.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => void submit(event)}
      noValidate
      className="border-beige-deep/60 bg-surface/70 mt-10 grid gap-5 rounded-3xl border p-6 sm:p-8"
    >
      <div>
        <p className="text-ink mb-2 text-sm font-medium">Calificación</p>
        <div className="flex gap-1" role="radiogroup" aria-label="Calificación de 1 a 5">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={rating === value}
              aria-label={`${String(value)} de 5`}
              onClick={() => {
                setRating(value);
              }}
              className={cn(
                'text-3xl leading-none transition-transform hover:scale-110',
                value <= rating ? 'text-[#b8955a]' : 'text-ink/15',
              )}
            >
              ★
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-ink grid gap-1.5 text-sm font-medium">
          Tu nombre
          <input name="name" maxLength={80} required className={inputClass} />
        </label>
        <label className="text-ink grid gap-1.5 text-sm font-medium">
          Tu puesto
          <input
            name="role"
            maxLength={80}
            placeholder="Ej. Desarrolladora backend"
            className={inputClass}
          />
        </label>
      </div>
      <label className="text-ink grid gap-1.5 text-sm font-medium">
        Relación conmigo
        <select name="relation" className={inputClass}>
          {RELATIONS.map((relation) => (
            <option key={relation}>{relation}</option>
          ))}
        </select>
      </label>
      <label className="text-ink grid gap-1.5 text-sm font-medium">
        Tu LinkedIn <span className="text-ink-soft font-normal">(opcional)</span>
        <input
          name="linkedin"
          maxLength={200}
          placeholder="linkedin.com/in/…"
          className={inputClass}
        />
      </label>
      <div className="grid gap-4">
        <p className="text-ink text-sm font-medium">
          Toca las frases que apliquen{' '}
          <span className="text-ink-soft font-normal">(puedes editarlas)</span>
        </p>
        {PHRASE_GROUPS.map((group) => (
          <div key={group.title} className="grid gap-2">
            <p className="text-ink-soft text-xs font-semibold tracking-[0.18em] uppercase">
              {group.title}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.phrases.map((phrase) => {
                const isOn = body.includes(phrase);
                return (
                  <button
                    key={phrase}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => {
                      togglePhrase(phrase);
                    }}
                    className={cn(
                      'rounded-full border px-3.5 py-2 text-left text-[13px] transition-colors',
                      isOn
                        ? 'bg-ink text-surface border-ink'
                        : 'border-ink/15 text-ink hover:border-ink/40',
                    )}
                  >
                    {isOn ? '✓ ' : '+ '}
                    {phrase}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <label className="text-ink grid gap-1.5 text-sm font-medium">
        Tu recomendación
        <textarea
          name="text"
          maxLength={1500}
          rows={6}
          value={body}
          onChange={(event) => {
            setBody(event.target.value);
          }}
          placeholder="Toca frases arriba o escribe con tus palabras."
          className={inputClass}
        />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="bg-ink text-surface rounded-full px-6 py-3.5 font-medium disabled:opacity-50"
      >
        {status === 'sending' ? 'Enviando…' : 'Enviar recomendación'}
      </button>
      <p className="text-ink-soft min-h-5 text-center text-sm" aria-live="polite">
        {hint ||
          (status === 'error' && 'No se pudo enviar. Intenta de nuevo en un momento.') ||
          (status === 'limit' && 'Ya recibí tus envíos de hoy. ¡Gracias!') ||
          ''}
      </p>
    </form>
  );
}
