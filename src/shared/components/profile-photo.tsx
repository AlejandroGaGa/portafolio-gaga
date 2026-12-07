import { getImageProps } from 'next/image';
import type { ReactNode } from 'react';
import type { Profile } from '@/core/interfaces/profile.interface';

/** Breakpoint desde el que la portada muestra el retrato vertical (`md` de Tailwind). */
const PORTRAIT_MEDIA = '(min-width: 768px)';

/**
 * Props de {@link ProfilePhoto}.
 */
interface ProfilePhotoProps {
  readonly profile: Profile;
  /**
   * `avatar`: siempre el recorte del rostro (círculos pequeños).
   * `responsive`: rostro en móvil y retrato vertical en escritorio.
   */
  readonly variant: 'avatar' | 'responsive';
  /** Texto alternativo; vacío si la foto es decorativa. */
  readonly alt: string;
  /** Prioriza la descarga cuando la foto es candidata a LCP (portada). */
  readonly priority?: boolean;
}

/**
 * Foto de perfil que llena su contenedor; sin foto, muestra una silueta.
 *
 * @remarks
 * Usa `<picture>` (dirección de arte): cada dispositivo descarga solo el recorte que necesita.
 * El contenedor define tamaño y forma (con `aspect-ratio`) para evitar saltos de layout.
 */
export function ProfilePhoto({
  profile,
  variant,
  alt,
  priority = false,
}: ProfilePhotoProps): ReactNode {
  if (profile.photo === undefined) return <PhotoPlaceholder label={alt} />;

  const shared = {
    alt,
    fill: true,
    ...(priority ? { fetchPriority: 'high' as const, loading: 'eager' as const } : {}),
  };
  const avatar = getImageProps({ ...shared, src: profile.photo.avatar, sizes: '160px' }).props;
  const portrait = getImageProps({
    ...shared,
    src: profile.photo.portrait,
    sizes: '(min-width: 1280px) 352px, 288px',
  }).props;

  return (
    <picture>
      {variant === 'responsive' && (
        <source media={PORTRAIT_MEDIA} srcSet={portrait.srcSet} sizes={portrait.sizes} />
      )}
      <img {...avatar} alt={alt} className="object-cover" />
    </picture>
  );
}

function PhotoPlaceholder({ label }: { readonly label: string }): ReactNode {
  return (
    <div
      role="img"
      aria-label={label}
      className="text-ink/25 grid size-full place-items-end justify-items-center overflow-hidden bg-[linear-gradient(135deg,rgb(255_255_255/0.9),rgb(242_196_141/0.5))]"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-[70%] w-[70%] translate-y-[8%] fill-current"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="4.5" />
        <path d="M3 21.5c0-4.7 4-8 9-8s9 3.3 9 8z" />
      </svg>
    </div>
  );
}
