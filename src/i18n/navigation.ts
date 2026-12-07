import { createNavigation } from 'next-intl/navigation';
import { routing } from '@/i18n/routing';

/** Navegación consciente del idioma (enlaces y ruta actual sin prefijo). */
export const { Link, usePathname } = createNavigation(routing);
