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
    <section id="contact" aria-labelledby="contact-title" className="section-shell pb-40 lg:pb-32">
      <div className="bg-ink text-cream grid grid-cols-1 gap-12 rounded-[2rem] p-6 sm:p-10 md:p-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start">
        <div>
          <p className="eyebrow text-cream/60">{t('eyebrow')}</p>
          <h2 id="contact-title" className="section-title">
            {t('title')}
          </h2>
          <p className="section-lead text-cream/75">{t('text')}</p>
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
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-cream/40 hover:bg-cream/10 flex min-h-12 w-full items-center justify-center rounded-full border px-6 font-medium transition sm:inline-flex sm:w-auto"
            >
              GitHub
            </a>
          </div>
          <p className="text-cream/60 mt-4 text-sm break-all">{profile.email}</p>
        </div>
        <CallRequestForm email={profile.email} />
      </div>
    </section>
  );
}
