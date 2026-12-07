import { getLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { chapterReader, profileReader } from '@/config/container';
import { JourneyShell } from '@/features/journey';
import { PersonJsonLd } from '@/shared/seo/person-json-ld';

/**
 * Página principal: el recorrido completo en el idioma de la URL.
 */
export default async function HomePage(): Promise<ReactNode> {
  const locale = await getLocale();
  const [profile, chapters] = await Promise.all([
    profileReader.get(locale),
    chapterReader.getAll(locale),
  ]);
  return (
    <>
      <PersonJsonLd profile={profile} chapters={chapters} locale={locale} />
      <JourneyShell profile={profile} chapters={chapters} />
    </>
  );
}
