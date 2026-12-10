import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { localizedPath } from '@/config/site';
import { chapterReader, profileReader } from '@/config/container';
import { ABOUT } from '@/content/about';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { CvPrintTrigger } from '@/features/cv/cv-print-trigger';
import { formatPeriod } from '@/shared/utils/format-period';
import { isWorkChapter } from '@/shared/utils/is-work-chapter';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('cv');
  return { title: t('title'), robots: { index: false, follow: false } };
}

/** Grupos de tecnologías del CV, tomadas del stack de cada empresa. */
const SKILL_GROUPS: readonly (readonly [Exclude<SkillGroup, 'other'>, readonly string[]])[] = [
  [
    'cloud',
    [
      'AWS',
      'EC2',
      'Lambda',
      'S3',
      'Multirregión',
      'Route 53',
      'Load Balancer',
      'ACM',
      'Docker',
      'CI/CD',
      'GitFlow',
      'DevOps',
      'Kubernetes',
      'Jenkins',
    ],
  ],
  [
    'dev',
    [
      'React',
      'React Native',
      'Next.js',
      'Node.js',
      'Express',
      'GraphQL',
      'Apollo',
      'Hasura',
      'Laravel',
      'PHP',
      'Redux',
      'TypeScript',
    ],
  ],
  ['data', ['PostgreSQL', 'DynamoDB', 'MySQL', 'MongoDB', 'Redis']],
];

type SkillGroup = 'cloud' | 'dev' | 'data' | 'other';

function skillsFrom(chapters: readonly Chapter[]): Record<SkillGroup, string[]> {
  const known = new Set(chapters.flatMap((chapter) => chapter.stack));
  const groups: Record<SkillGroup, string[]> = { cloud: [], dev: [], data: [], other: [] };
  for (const [group, items] of SKILL_GROUPS) {
    groups[group] = items.filter((item) => known.has(item));
  }
  const grouped = new Set(SKILL_GROUPS.flatMap(([, items]) => items));
  groups.other = [...known].filter((item) => !grouped.has(item)).slice(0, 6);
  return groups;
}

/**
 * CV imprimible (A4) con la identidad del sitio: negro, blanco y beige.
 */
export default async function CvPage(): Promise<ReactNode> {
  const locale = await getLocale();
  const [t, profile, all] = await Promise.all([
    getTranslations('cv'),
    profileReader.get(locale),
    chapterReader.getAll(locale),
  ]);
  const work = all.filter(isWorkChapter).reverse();
  const about = ABOUT[locale];
  const skills = skillsFrom(work);
  const present = t('present');
  const linkedin = profile.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  return (
    <>
      <CvPrintTrigger backHref={localizedPath(locale)} />
      <main className="cv-sheet text-ink mx-auto grid w-[210mm] max-w-full grid-cols-1 bg-white shadow-2xl sm:my-8 sm:grid-cols-[66mm_1fr] print:my-0 print:grid-cols-[66mm_1fr] print:shadow-none">
        <aside className="bg-beige/70 flex flex-col gap-5 px-7 py-9">
          {profile.photo && (
            // eslint-disable-next-line @next/next/no-img-element -- imagen fija para impresión
            <img
              src={profile.photo.avatar}
              alt={profile.fullName}
              className="size-28 rounded-full border-4 border-white object-cover shadow-md"
            />
          )}
          <CvBlock title={t('contact')}>
            <ul className="flex flex-col gap-1.5 text-[9pt] [overflow-wrap:anywhere]">
              <li>{profile.email}</li>
              <li>{linkedin}</li>
              <li>{profile.githubUrl.replace(/^https?:\/\//, '')}</li>
              <li>{t('location')}</li>
            </ul>
          </CvBlock>
          {(Object.entries(skills) as [SkillGroup, string[]][])
            .filter(([, items]) => items.length > 0)
            .map(([group, items]) => (
              <CvBlock key={group} title={t(`skills.${group}` as const)}>
                <ul className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <li key={item} className="rounded-full bg-white px-2.5 py-0.5 text-[8.5pt]">
                      {item}
                    </li>
                  ))}
                </ul>
              </CvBlock>
            ))}
          <CvBlock title={t('education')}>
            <ul className="grid gap-2 text-[9pt] leading-snug">
              <li>
                <b>{t('eduDegree')}</b>
                <br />
                Universidad Tecnológica de Puebla · 2020–2022
              </li>
              <li>
                <b>{t('eduTsu')}</b>
                <br />
                Universidad Tecnológica de Puebla · 2018–2020
              </li>
            </ul>
          </CvBlock>
          <CvBlock title={t('languages')}>
            <p className="text-[9.5pt] leading-snug">{t('languagesText')}</p>
          </CvBlock>
          <CvBlock title={t('hobbies')}>
            <p className="text-[9.5pt] leading-snug">
              {about.hobbies.map((hobby) => hobby.title).join(' · ')}
            </p>
          </CvBlock>
        </aside>

        <section className="flex flex-col gap-5 px-9 py-9">
          <header>
            <p className="text-ink-soft text-[8pt] font-semibold tracking-[0.25em] uppercase">
              {profile.headline}
            </p>
            <h1 className="mt-2 text-[30pt] leading-none font-medium tracking-tight">
              {profile.fullName}
            </h1>
            <p className="text-ink-soft mt-4 text-justify text-[10pt] leading-relaxed">
              {t('summary')}
            </p>
          </header>

          <CvBlock title={t('experience')}>
            <ol className="flex flex-col gap-3.5">
              {work.map((chapter) => (
                <li key={chapter.slug} className="cv-avoid-break border-beige-deep border-l-2 pl-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[11.5pt] font-semibold">{chapter.company}</h3>
                    <span className="text-ink-soft shrink-0 text-[8.5pt] tabular-nums">
                      {formatPeriod(chapter.period, present, locale)}
                    </span>
                  </div>
                  <p className="text-[9.5pt] font-medium">
                    {chapter.role}
                    {chapter.client && (
                      <span className="text-ink-soft font-normal">
                        {' '}
                        · {t('client')} {chapter.client.name}
                      </span>
                    )}
                  </p>
                  <p className="mt-1.5 text-[9.5pt] leading-snug">{chapter.impact}</p>
                  <ul className="mt-1.5 flex flex-col gap-1">
                    {chapter.achievements.slice(0, 2).map((achievement) => (
                      <li
                        key={achievement.description}
                        className="before:bg-beige-deep relative pl-3 text-[9pt] leading-snug before:absolute before:top-[0.55em] before:left-0 before:size-1.5 before:rounded-full"
                      >
                        {achievement.metric && <b>{achievement.metric} </b>}
                        {achievement.description}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </CvBlock>

          <footer className="border-ink/10 text-ink-soft mt-auto border-t pt-3 text-[8pt]">
            {t('footer')}
          </footer>
        </section>
      </main>
    </>
  );
}

function CvBlock({
  title,
  children,
}: {
  readonly title: string;
  readonly children: ReactNode;
}): ReactNode {
  return (
    <div>
      <h2 className="text-ink mb-2.5 text-[8pt] font-semibold tracking-[0.22em] uppercase">
        {title}
      </h2>
      {children}
    </div>
  );
}
