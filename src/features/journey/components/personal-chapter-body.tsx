import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { About } from '@/core/interfaces/about.interface';
import { HobbyBlock } from '@/features/journey/components/hobby-block';
import { SectionLabel } from '@/features/journey/components/sections/section-label';

/**
 * Cuerpo del capítulo 0: pasatiempos con fotos y videos, cómo trabajo y lo que sigue.
 */
export function PersonalChapterBody({ about }: { readonly about: About }): ReactNode {
  const t = useTranslations('about');

  return (
    <div className="flex flex-col gap-14">
      <div>
        <SectionLabel>{t('hobbiesTitle')}</SectionLabel>
        <ul className="flex flex-col gap-12">
          {about.hobbies.map((hobby) => (
            <li key={hobby.id}>
              <HobbyBlock hobby={hobby} />
            </li>
          ))}
        </ul>
      </div>

      <div>
        <SectionLabel>{t('valuesTitle')}</SectionLabel>
        <dl className="divide-ink/10 divide-y">
          {about.values.map((value) => (
            <div key={value.title} className="py-4 first:pt-1">
              <dt className="text-ink font-medium">{value.title}</dt>
              <dd className="text-ink-soft mt-1 text-justify leading-relaxed hyphens-auto">
                {value.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <aside className="bg-ink text-cream rounded-3xl p-7">
        <p className="text-cream/70 text-xs font-semibold tracking-[0.2em] uppercase">
          {t('nextTitle')}
        </p>
        <p className="mt-3 text-justify text-lg leading-relaxed hyphens-auto">{about.nextGoal}</p>
      </aside>
    </div>
  );
}
