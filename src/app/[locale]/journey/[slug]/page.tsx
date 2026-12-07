import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { localizedPath } from '@/config/site';
import { chapterReader, profileReader } from '@/config/container';
import { JourneyShell } from '@/features/journey';
import { routing } from '@/i18n/routing';

/**
 * Props de la ruta de capítulo.
 */
interface ChapterPageProps {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
}

export const dynamicParams = false;

/**
 * Genera una página estática por capítulo e idioma.
 */
export async function generateStaticParams(): Promise<{ locale: string; slug: string }[]> {
  const perLocale = await Promise.all(
    routing.locales.map(async (locale) => {
      const chapters = await chapterReader.getAll(locale);
      return chapters.map((chapter) => ({ locale, slug: chapter.slug }));
    }),
  );
  return perLocale.flat();
}

/**
 * Metadatos propios del capítulo, para compartir el enlace.
 */
export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const [{ slug }, locale, t] = await Promise.all([
    params,
    getLocale(),
    getTranslations('metadata'),
  ]);
  const [chapter, profile] = await Promise.all([
    chapterReader.getBySlug(slug, locale),
    profileReader.get(locale),
  ]);
  if (!chapter) return {};
  return {
    title: t('chapterTitle', {
      company: chapter.company,
      role: chapter.role,
      initials: profile.initials,
    }),
    description: `${chapter.impact} ${chapter.legacy.description}`.slice(0, 160),
    alternates: {
      canonical: localizedPath(locale, `/journey/${slug}`),
      languages: {
        es: `/journey/${slug}`,
        en: `/en/journey/${slug}`,
        'x-default': `/journey/${slug}`,
      },
    },
    openGraph: {
      type: 'article',
      url: localizedPath(locale, `/journey/${slug}`),
      title: `${chapter.company} · ${chapter.role}`,
      description: chapter.impact,
      images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630 }],
    },
  };
}

/**
 * Deep link a un capítulo: muestra el recorrido con ese capítulo abierto (escritorio)
 * o desplazado hasta él (móvil).
 */
export default async function ChapterPage({ params }: ChapterPageProps): Promise<ReactNode> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);

  const [chapter, chapters, profile] = await Promise.all([
    chapterReader.getBySlug(slug, locale),
    chapterReader.getAll(locale),
    profileReader.get(locale),
  ]);
  if (!chapter) notFound();

  return <JourneyShell profile={profile} chapters={chapters} initialSlug={chapter.slug} />;
}
