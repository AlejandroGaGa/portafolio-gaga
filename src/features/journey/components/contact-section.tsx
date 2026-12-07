import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { CallRequestForm } from '@/features/journey/components/call-request-form';
import type { Profile } from '@/core/interfaces/profile.interface';

/**
 * Props de {@link ContactSection}.
 */
interface ContactSectionProps {
  readonly profile: Profile;
}

/**
 * Cierre del recorrido con llamada a contacto: correo y LinkedIn.
 */
export function ContactSection({ profile }: ContactSectionProps): ReactNode {
  const t = useTranslations('contact');

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-6xl px-5 pt-16 pb-40 md:px-10 lg:pb-24"
    >
      <div className="bg-ink text-cream grid grid-cols-1 gap-10 rounded-3xl p-6 sm:p-8 md:p-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start">
        <div>
          <h2 id="contact-title" className="font-display text-4xl tracking-tight md:text-5xl">
            {t('title')}
          </h2>
          <p className="text-cream/80 mt-4 max-w-lg text-justify hyphens-auto">{t('text')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="bg-cream text-ink flex min-h-12 w-full items-center justify-center rounded-full px-6 font-medium sm:inline-flex sm:w-auto"
            >
              {t('email')}
              <span className="sr-only">: {profile.email}</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-cream/40 hover:bg-cream/10 flex min-h-12 w-full items-center justify-center rounded-full border px-6 font-medium transition sm:inline-flex sm:w-auto"
            >
              {t('linkedin')}
            </a>
          </div>
          <p className="text-cream/60 mt-4 text-sm break-all">{profile.email}</p>
        </div>
        <CallRequestForm email={profile.email} />
      </div>
    </section>
  );
}
