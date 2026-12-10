'use client';

import { useTranslations } from 'next-intl';
import { useState, type ReactNode } from 'react';
import type { Chapter } from '@/core/interfaces/chapter.interface';
import type { Profile } from '@/core/interfaces/profile.interface';
import { LanguageSwitcher } from '@/features/journey/components/language-switcher';
import { useEscapeKey } from '@/features/journey/hooks/use-escape-key.hook';
import { Link } from '@/i18n/navigation';
import { CurrentDate } from '@/features/journey/components/current-date';
import { MiloMusicToggle } from '@/features/milo/components/milo-music';
import { HandednessSwitch } from '@/shared/handedness/handedness-prompt';
import { ThemeToggle } from '@/shared/theme/theme-toggle';
import { MiloNavButton } from '@/features/milo/components/milo-nav-button';
import { ProfilePhoto } from '@/shared/components/profile-photo';
import { cn } from '@/shared/utils/cn';

/**
 * Props de {@link SiteHeader}.
 */
interface SiteHeaderProps {
  readonly profile: Profile;
  readonly chapters: readonly Chapter[];
  /** Muestra el avatar junto a las iniciales (la foto de portada ya no se ve). */
  readonly showAvatar: boolean;
  readonly onNavigate: (id: string) => void;
}

/**
 * Encabezado fijo: avatar e iniciales a la izquierda y menú hamburguesa a la derecha.
 */
export function SiteHeader({
  profile,
  chapters,
  showAvatar,
  onNavigate,
}: SiteHeaderProps): ReactNode {
  const t = useTranslations();
  const [isOpen, setIsOpen] = useState(false);

  const go = (id: string): void => {
    setIsOpen(false);
    onNavigate(id);
  };
  useEscapeKey(isOpen, () => {
    setIsOpen(false);
  });

  return (
    <header className="fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)]">
      <button
        type="button"
        tabIndex={-1}
        aria-label={t('header.closeMenu')}
        onClick={() => {
          setIsOpen(false);
        }}
        className={cn(
          'bg-ink/25 fixed inset-0 -z-10 transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
      <div className="glass lefty:flex-row-reverse lg:lefty:flex-row relative mx-3 mt-3 flex h-14 items-center justify-between rounded-2xl px-4 md:mx-6">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            go('top');
          }}
          className={cn(
            'font-display flex min-h-11 items-center text-xl font-semibold tracking-tight transition-[gap] duration-500',
            showAvatar ? 'gap-2.5' : 'gap-0',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'border-surface relative size-9 shrink-0 overflow-hidden rounded-full border-2 shadow-md transition-all duration-500 ease-out',
              showAvatar ? 'max-w-9 scale-100 opacity-100' : 'max-w-0 scale-50 border-0 opacity-0',
            )}
          >
            <ProfilePhoto profile={profile} variant="avatar" alt="" />
          </span>
          {profile.initials}
        </a>
        <CurrentDate />
        <div className="lefty:flex-row-reverse lg:lefty:flex-row flex items-center gap-1">
          <MiloMusicToggle />
          <MiloNavButton />
          <ThemeToggle />
          <LanguageSwitcher />
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="site-menu"
            aria-label={isOpen ? t('header.closeMenu') : t('header.openMenu')}
            onClick={() => {
              setIsOpen((open) => !open);
            }}
            className="hover:bg-surface/60 grid size-11 place-items-center rounded-xl transition"
          >
            <span className="relative block h-3 w-5">
              <span
                className={cn(
                  'bg-ink absolute left-0 h-0.5 w-5 transition',
                  isOpen ? 'top-1.5 rotate-45' : 'top-0',
                )}
              />
              <span
                className={cn(
                  'bg-ink absolute left-0 h-0.5 w-5 transition',
                  isOpen ? 'top-1.5 -rotate-45' : 'top-2.5',
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="site-menu"
        aria-label={t('header.chapters')}
        className={cn(
          'bg-cream border-surface/70 mx-3 mt-2 overflow-hidden rounded-2xl border shadow-xl transition-all duration-300 md:mx-6 md:ml-auto md:w-80',
          isOpen ? 'max-h-[70dvh] opacity-100' : 'pointer-events-none max-h-0 opacity-0',
        )}
      >
        <ol className="p-2">
          {chapters.map((chapter) => (
            <li key={chapter.slug}>
              <Link
                href={`/journey/${chapter.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  go(chapter.slug);
                }}
                className="hover:bg-surface flex min-h-12 items-center gap-3 rounded-xl px-3"
              >
                <span className="font-medium">{chapter.company}</span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="border-ink/10 border-t p-2 lg:hidden">
          <HandednessSwitch />
        </div>
      </nav>
    </header>
  );
}
