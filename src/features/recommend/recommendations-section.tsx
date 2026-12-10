'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState, type ReactNode } from 'react';
import type { Recommendation } from '@/content/recommendations';
import { cn } from '@/shared/utils/cn';
import { useAutoScroll } from '@/features/recommend/use-auto-scroll';
import { Reveal } from '@/shared/components/reveal';

const RELATION_EN: Readonly<Record<string, string>> = {
  'Fui parte de su equipo': 'Was on his team',
  'Fue mi compañero': 'Peer',
  'Fue mi líder': 'He was my lead',
  'Fui su jefe/a': 'I was his manager',
  'Cliente o colaborador externo': 'Client or external collaborator',
};

interface RecCardProps {
  readonly rec: Recommendation;
  readonly relation: string | undefined;
  readonly label: string;
  readonly isCopy?: boolean;
  readonly full?: boolean;
}

function RecCard({ rec, relation, label, isCopy = false, full = false }: RecCardProps): ReactNode {
  return (
    <li
      aria-hidden={isCopy || undefined}
      className={cn(
        'glass-strong border-surface/70 flex flex-col gap-3 rounded-3xl border p-6 shadow-sm',
        full ? 'w-full' : 'w-[80vw] max-w-[380px] shrink-0 sm:w-[380px]',
      )}
    >
      <div>
        {rec.linkedin ? (
          <a
            href={rec.linkedin.startsWith('http') ? rec.linkedin : `https://${rec.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isCopy ? -1 : undefined}
            className="text-ink font-semibold underline-offset-4 hover:underline"
          >
            {rec.name}
          </a>
        ) : (
          <span className="text-ink font-semibold">{rec.name}</span>
        )}
        {rec.role && <span className="text-ink block text-sm font-semibold">{rec.role}</span>}
        {relation && <span className="text-ink-soft block text-xs">{relation}</span>}
      </div>
      <p className="text-sm font-medium text-[#b8955a]">★ {label}</p>
      <p className={cn('text-ink-soft text-sm leading-relaxed', !full && 'line-clamp-6')}>
        “{rec.text}”
      </p>
    </li>
  );
}

/**
 * "Lo que dice mi equipo": recomendaciones reales, con promedio de calificación.
 * No se muestra si todavía no hay ninguna.
 */
export function RecommendationsSection(): ReactNode {
  const t = useTranslations('recommendations');
  const [items, setItems] = useState<readonly Recommendation[]>([]);
  const [showAll, setShowAll] = useState(false);
  const trackRef = useAutoScroll<HTMLDivElement>();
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
  const cardProps = (rec: Recommendation): Omit<RecCardProps, 'isCopy' | 'full'> => {
    const relation =
      rec.relation && isEnglish ? (RELATION_EN[rec.relation] ?? rec.relation) : rec.relation;
    const stars = Math.max(1, Math.min(5, Math.round(rec.rating)));
    return { rec, relation, label: t('stars', { count: stars }) };
  };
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
      {showAll ? (
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {items.map((rec, index) => (
            <RecCard key={`${String(index)}-${rec.name}`} full {...cardProps(rec)} />
          ))}
        </ul>
      ) : (
        <div
          ref={trackRef}
          data-scroll-x=""
          data-lenis-prevent=""
          className="recs-viewport -mx-6 mt-12 cursor-grab [scrollbar-width:none] overflow-x-auto overscroll-x-contain py-2 select-none sm:-mx-8 md:mx-0 [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex w-max gap-4 pr-4">
            {[...items, ...items].map((rec, index) => (
              <RecCard
                key={`${String(index)}-${rec.name}`}
                isCopy={index >= items.length}
                {...cardProps(rec)}
              />
            ))}
          </ul>
        </div>
      )}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => {
            setShowAll((value) => !value);
          }}
          className="border-ink/15 text-ink hover:border-ink/40 rounded-full border px-6 py-2.5 text-sm font-medium"
        >
          {showAll ? t('showLess') : t('showAll', { count: items.length })}
        </button>
      </div>
    </section>
  );
}
