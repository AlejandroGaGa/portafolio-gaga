'use client';

import NextImage, { type ImageProps } from 'next/image';
import { useState, type ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

/**
 * `next/image` con skeleton: mientras la imagen carga se ve un bloque animado del mismo
 * tamaño (ocupa su contenedor en imágenes `fill`) y la foto aparece con un fundido.
 */
export default function SkeletonImage({ className, onLoad, ...props }: ImageProps): ReactNode {
  const [isLoaded, setLoaded] = useState(false);
  const image = (
    <NextImage
      {...props}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      className={cn(
        'transition-opacity duration-500',
        isLoaded ? 'opacity-100' : 'opacity-0',
        className,
      )}
    />
  );
  if (!props.fill) return image;
  return (
    <>
      {!isLoaded && <span aria-hidden="true" className="skeleton absolute inset-0" />}
      {image}
    </>
  );
}
