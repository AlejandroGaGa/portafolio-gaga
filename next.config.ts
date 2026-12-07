import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

/**
 * Configuración de Next.js.
 *
 * @remarks
 * React Compiler activo: memoización automática sin `useMemo` manual.
 * El plugin de next-intl apunta a la configuración de idioma por petición.
 */
const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);
