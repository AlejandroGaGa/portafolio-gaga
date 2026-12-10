import type { Profile } from '@/core/interfaces/profile.interface';
import { HobbyMediaKind } from '@/core/enums/hobby-media-kind.enum';
import type { HobbyMedia } from '@/core/interfaces/hobby-media.interface';
import type { Localized } from '@/core/types/localized.type';

/** Datos del perfil que no cambian con el idioma. */
const BASE = {
  fullName: 'Alejandro Garcia Gallardo',
  initials: 'A.G.G',
  email: 'alejandro.g.g.developer@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/alejandro-garcia-gallardo-17b62723a/',
  githubUrl: 'https://github.com/AlejandroGaGa',
  photo: {
    portrait: '/images/profile.jpg',
    avatar: '/images/profile-avatar.jpg',
  },
} as const;

/** Fotos del carrusel de la portada: [archivo, alt en español, alt en inglés]. */
const GALLERY: readonly (readonly [number, string, string])[] = [
  [1, 'Retrato en la oficina', 'Portrait at the office'],
  [2, 'En mi lugar de trabajo en B Life', 'At my desk at B Life'],
  [3, 'Frente al logo de B Life', 'Next to the B Life logo'],
  [4, 'Con mi equipo y nuestras tazas', 'With my team and our mugs'],
  [5, 'Programando en casa', 'Coding at home'],
  [6, 'En un concierto con amigos', 'At a concert with friends'],
  [7, 'Descansando en una silla colgante', 'Relaxing in a hanging chair'],
  [8, 'Con la ciudad de noche de fondo', 'With the city at night behind me'],
  [9, 'De viaje en el auto', 'On the road in the car'],
];

function gallery(locale: 0 | 1): readonly HobbyMedia[] {
  return GALLERY.map((item) => ({
    kind: HobbyMediaKind.IMAGE,
    src: `/images/gallery/photo-${String(item[0])}.jpg`,
    alt: locale === 0 ? item[1] : item[2],
  }));
}

/**
 * Perfil del autor, en español e inglés.
 *
 * @remarks
 * Fotos: `public/images/profile.jpg` (retrato 4:5) y `profile-avatar.jpg` (rostro, cuadrado).
 */
export const PROFILE: Localized<Profile> = {
  es: { ...BASE, headline: 'Desarrollador fullstack y líder técnico', gallery: gallery(0) },
  en: { ...BASE, headline: 'Fullstack developer & tech lead', gallery: gallery(1) },
};
