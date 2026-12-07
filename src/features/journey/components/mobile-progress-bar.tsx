import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import { useChapterLabel } from '@/features/journey/hooks/use-chapter-label.hook';
import { ChevronIcon } from '@/shared/components/chevron-icon';
import { cn } from '@/shared/utils/cn';

/**
 * Props de {@link MobileProgressBar}.
 */
interface MobileProgressBarProps {
  readonly chapters: readonly Chapter[];
  readonly activeIndex: number;
  readonly onNavigate: (id: string) => void;
}

/**
 * Barra inferior en móvil (zona del pulgar): progreso y botones anterior/siguiente.
 */
export function MobileProgressBar({
  chapters,
  activeIndex,
  onNavigate,
}: MobileProgressBarProps): ReactNode {
  const t = useTranslations();
  const chapterLabel = useChapterLabel(chapters);
  const chapter = chapters[activeIndex];
  const previous = chapters[activeIndex - 1];
  const next = chapters[activeIndex + 1];

  return (
    <nav
      aria-label={t('mobileBar.label')}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-500 lg:hidden',
        chapter ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0',
      )}
    >
      <div className="glass mx-auto flex max-w-md items-center gap-2 rounded-2xl p-2">
        <NavButton
          label={t('mobileBar.previous')}
          disabled={!previous}
          onClick={() => {
            if (previous) onNavigate(previous.slug);
          }}
        >
          <ChevronIcon direction="left" />
        </NavButton>
        <div className="min-w-0 flex-1 text-center">
          <p className="truncate text-sm font-semibold" aria-live="polite">
            {chapter?.company}
          </p>
          <p className="text-ink-soft text-xs tabular-nums">{chapterLabel(activeIndex)}</p>
          <div className="mt-1 flex justify-center gap-1" aria-hidden="true">
            {chapters.map((item, index) => (
              <span
                key={item.slug}
                className="h-1 w-6 rounded-full transition-colors duration-500"
                style={{
                  backgroundColor:
                    index <= activeIndex && chapter ? chapter.brand.color : 'rgb(29 26 22 / 0.15)',
                }}
              />
            ))}
          </div>
        </div>
        <NavButton
          label={t('mobileBar.next')}
          disabled={!next}
          onClick={() => {
            if (next) onNavigate(next.slug);
          }}
        >
          <ChevronIcon direction="right" />
        </NavButton>
      </div>
    </nav>
  );
}

interface NavButtonProps {
  readonly label: string;
  readonly disabled: boolean;
  readonly onClick: () => void;
  readonly children: ReactNode;
}

function NavButton({ label, disabled, onClick, children }: NavButtonProps): ReactNode {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-12 place-items-center rounded-xl bg-white/70 text-2xl leading-none transition active:scale-95 disabled:opacity-30"
    >
      {children}
    </button>
  );
}
