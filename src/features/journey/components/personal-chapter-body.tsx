import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { About } from '@/core/interfaces/about.interface';
import { HobbyExplorer } from '@/features/journey/components/hobby-explorer';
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
        <HobbyExplorer hobbies={about.hobbies} />
      </div>

      <div>
        <SectionLabel>{t('valuesTitle')}</SectionLabel>
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {about.values.map((value) => (
            <div key={value.title} className="border-ink/15 border-t pt-4">
              <dt className="text-ink font-medium">{value.title}</dt>
              <dd className="text-ink-soft mt-1.5 leading-relaxed">{value.description}</dd>
            </div>
          ))}
        </dl>
      </div>

      <aside className="bg-ink text-cream rounded-3xl p-7">
        <p className="text-cream/70 text-xs font-semibold tracking-[0.2em] uppercase">
          {t('nextTitle')}
        </p>
        <p className="mt-3 text-lg leading-relaxed hyphens-auto md:text-justify">
          {about.nextGoal}
        </p>
      </aside>
    </div>
  );
}
