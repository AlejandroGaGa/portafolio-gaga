import type { ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { ChallengeButton } from '@/features/journey/components/challenge-button';
import { ChapterTag } from '@/features/journey/components/chapter-tag';
import { ClientBadge } from '@/features/journey/components/client-badge';
import { cn } from '@/shared/utils/cn';

/**
 * Texto de la carátula: degradado oscuro al pie con empresa, puesto, insignias y el botón
 * del reto. Va encima de {@link ChapterObject}, con la misma forma, para que todas las
 * carátulas se vean iguales.
 *
 * @remarks
 * Es hermano del botón de la carátula (no hijo) para no anidar botones; solo el botón del
 * reto recibe clics.
 */
export function ChapterCoverInfo({
  chapter,
  showChallenge = true,
  className,
}: {
  readonly chapter: Chapter;
  readonly showChallenge?: boolean;
  readonly className?: string;
}): ReactNode {
  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 flex flex-col justify-end overflow-hidden rounded-[2rem]',
        className,
      )}
    >
      <div className="flex flex-col items-start gap-1.5 bg-linear-to-t from-[#141210] from-35% via-[#141210]/80 to-transparent px-[8%] pt-[22%] pb-[8%] text-left text-white">
        <p className="line-clamp-2 text-base leading-tight font-semibold drop-shadow-sm sm:text-lg">
          {chapter.company}
        </p>
        <p className="line-clamp-2 text-xs leading-snug text-white/80 sm:text-sm">{chapter.role}</p>
        {(chapter.client ?? chapter.tag) && (
          <div className="mt-1 flex flex-wrap gap-1.5">
            {chapter.client && <ClientBadge client={chapter.client} onDark />}
            <ChapterTag tag={chapter.tag} onDark />
          </div>
        )}
        {showChallenge && chapter.challenge && (
          <ChallengeButton slug={chapter.slug} onDark className="pointer-events-auto mt-2" />
        )}
      </div>
    </div>
  );
}
