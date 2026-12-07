import type { Locale } from '@/core/enums/locale.enum';
import type messages from '@/i18n/messages/es.json';

/** Tipado de next-intl: claves de mensajes y idiomas verificados en compilación. */
declare module 'next-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}

declare global {
  type Messages = typeof messages;
}
