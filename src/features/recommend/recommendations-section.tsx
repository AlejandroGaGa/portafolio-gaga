'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState, type ReactNode } from 'react';
import type { Recommendation } from '@/content/recommendations';
import { Reveal } from '@/shared/components/reveal';

const RELATION_EN: Readonly<Record<string, string>> = {
  'Fui parte de su equipo': 'Was on his team',
  'Fue mi compañero': 'Peer',
  'Fue mi líder': 'He was my lead',
  'Fui su jefe/a': 'I was his manager',
  'Cliente o colaborador externo': 'Client or external collaborator',
};

/**
 * "Lo que dice mi equipo": recomendaciones reales, con promedio de calificación.
 * No se muestra si todavía no hay ninguna.
 */
export function RecommendationsSection(): ReactNode {
  const t = useTranslations('recommendations');
  const [items, setItems] = useState<readonly Recommendation[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/recommend', { signal: controller.signal })
      .then(async (response) =>
        response.ok ? ((await response.json()) as { items: Recommendation[] }) : null,
      )
      .then((data) => {
        if (data) setItems(data.items);
      })
      .catch(() => undefined);
    return () => {
      controller.abort();
    };
  }, []);
  if (items.length === 0) return null;
  const isEnglish = t('locale') === 'en';
  const average = items.reduce((sum, rec) => sum + rec.rating, 0) / items.length;

  return (
    <section id="recomendaciones" aria-labelledby="recs-title" className="section-shell">
      <Reveal>
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2 id="recs-title" className="section-title">
          {t('title')}
        </h2>
        <p className="section-lead">
          <span className="text-[#b8955a]">★</span> {average.toFixed(1)} ·{' '}
          {t('count', { count: items.length })}
        </p>
      </Reveal>
      <ul
        data-scroll-x=""
        className="-mx-6 mt-12 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto px-6 pb-3 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((rec) => {
          const stars = Math.max(1, Math.min(5, Math.round(rec.rating)));
          const relation =
            rec.relation && isEnglish ? (RELATION_EN[rec.relation] ?? rec.relation) : rec.relation;
          const meta = [rec.role, relation].filter(Boolean).join(' · ');
          return (
            <li
              key={`${rec.name}-${rec.text.slice(0, 20)}`}
              className="glass-strong border-surface/70 flex w-[82vw] max-w-sm shrink-0 snap-center flex-col gap-3 rounded-3xl border p-6 shadow-sm md:w-auto md:max-w-none"
            >
              <span className="tracking-[0.15em] text-[#b8955a]" aria-label={`${String(stars)}/5`}>
                {'★'.repeat(stars)}
                <span className="text-ink/15">{'★'.repeat(5 - stars)}</span>
              </span>
              <p className="text-ink leading-relaxed">“{rec.text}”</p>
              <div className="mt-auto pt-2">
                {rec.linkedin ? (
                  <a
                    href={
                      rec.linkedin.startsWith('http') ? rec.linkedin : `https://${rec.linkedin}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink font-medium underline-offset-4 hover:underline"
                  >
                    {rec.name}
                  </a>
                ) : (
                  <span className="text-ink font-medium">{rec.name}</span>
                )}
                {meta && <span className="text-ink-soft block text-sm">{meta}</span>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
