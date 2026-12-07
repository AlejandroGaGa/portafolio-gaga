import type { Profile } from '@/core/interfaces/profile.interface';
import type { Localized } from '@/core/types/localized.type';

/** Datos del perfil que no cambian con el idioma. */
const BASE = {
  fullName: 'Alejandro Garcia Gallardo',
  initials: 'A.G.G',
  email: 'alejandro.g.g.developer@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/alejandro-garcia-gallardo-17b62723a/',
  photo: {
    portrait: '/images/profile.jpg',
    avatar: '/images/profile-avatar.jpg',
  },
} as const;

/**
 * Perfil del autor, en español e inglés.
 *
 * @remarks
 * Fotos: `public/images/profile.jpg` (retrato 4:5) y `profile-avatar.jpg` (rostro, cuadrado).
 */
export const PROFILE: Localized<Profile> = {
  es: { ...BASE, headline: 'Gerente de desarrollo de software' },
  en: { ...BASE, headline: 'Software development manager' },
};
