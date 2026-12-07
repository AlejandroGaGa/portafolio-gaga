import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ChapterSectionProps } from '@/core/interfaces/chapter-section-props.interface';
import { SectionLabel } from '@/features/journey/components/sections/section-label';

/**
 * Alcance en formato compacto: personas a cargo, sistemas y presupuesto, si aplica.
 */
export function ScopeSection({ chapter }: ChapterSectionProps): ReactNode {
  const t = useTranslations('sections');
  const { people, systems, budget } = chapter.scope;

  return (
    <div>
      <SectionLabel>{t('scope')}</SectionLabel>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 text-[0.95rem]">
        <dt className="text-ink-soft">{t('people')}</dt>
        <dd className="text-ink font-medium">
          {people > 0 ? t('teamLead', { count: people }) : t('individualContributor')}
        </dd>
        <dt className="text-ink-soft">{t('systems')}</dt>
        <dd className="text-ink font-medium">{systems.join(' · ')}</dd>
        {budget !== undefined && (
          <>
            <dt className="text-ink-soft">{t('budget')}</dt>
            <dd className="text-ink font-medium">{budget}</dd>
          </>
        )}
      </dl>
    </div>
  );
}
