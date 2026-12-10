import Image from '@/shared/components/skeleton-image';
import type { ReactNode } from 'react';

/** Carita de Milo para el encabezado y los mensajes del chat. */
export function MiloAvatar({ className = 'size-9' }: { readonly className?: string }): ReactNode {
  return (
    <span className={`bg-beige relative block shrink-0 overflow-hidden rounded-full ${className}`}>
      <Image src="/images/milo/milo-face.webp" alt="" fill sizes="48px" className="object-cover" />
    </span>
  );
}
