import type { ReactNode } from 'react';
import { SITE_URL, localizedPath } from '@/config/site';
import { ABOUT } from '@/content/about';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Profile } from '@/core/interfaces/profile.interface';
import type { Locale } from '@/core/enums/locale.enum';
import { isWorkChapter } from '@/shared/utils/is-work-chapter';

/**
 * Datos estructurados (schema.org) de la persona y el sitio, para resultados enriquecidos.
 */
export function PersonJsonLd({
  profile,
  chapters,
  locale,
}: {
  readonly profile: Profile;
  readonly chapters: readonly Chapter[];
  readonly locale: Locale;
}): ReactNode {
  const work = chapters.filter(isWorkChapter);
  const current = work.at(-1);
  const knowsAbout = [...new Set(work.flatMap((chapter) => chapter.stack))].slice(0, 30);
  const tiktok = ABOUT[locale].hobbies.find((hobby) => hobby.tiktok)?.tiktok?.url;
  const url = `${SITE_URL}${localizedPath(locale)}`;

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: profile.fullName,
        alternateName: 'Alejandro Gallardo',
        jobTitle: profile.headline,
        url,
        image: `${SITE_URL}${profile.photo?.portrait ?? '/icon.png'}`,
        sameAs: [profile.linkedinUrl, profile.githubUrl, tiktok].filter(Boolean),
        knowsAbout,
        knowsLanguage: ['es'],
        nationality: { '@type': 'Country', name: 'México' },
        address: { '@type': 'PostalAddress', addressCountry: 'MX' },
        ...(current ? { worksFor: { '@type': 'Organization', name: current.company } } : {}),
        alumniOf: work.slice(0, -1).map((chapter) => ({
          '@type': 'Organization',
          name: chapter.company,
        })),
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#page`,
        url,
        name: profile.fullName,
        inLanguage: locale,
        mainEntity: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line @typescript-eslint/naming-convention -- API de React
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
