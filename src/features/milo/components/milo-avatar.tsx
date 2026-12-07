import Image from 'next/image';
import type { ReactNode } from 'react';

/** Carita de Milo para el encabezado y los mensajes del chat. */
export function MiloAvatar({ className = 'size-9' }: { readonly className?: string }): ReactNode {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-full bg-[#efe6da] ${className}`}
    >
      <Image src="/images/milo/milo-face.webp" alt="" fill sizes="48px" className="object-cover" />
    </span>
  );
}
