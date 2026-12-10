'use client';

import NextImage, { type ImageProps } from 'next/image';
import { useState, type ReactNode } from 'react';
import { Loader } from '@/shared/components/loader';
import { cn } from '@/shared/utils/cn';

/**
 * `next/image` con loader: mientras la imagen carga se ve un loader centrado en su
 * contenedor (imágenes `fill`) y la foto aparece con un fundido.
 */
export default function LoadingImage({
  className,
  onLoad,
  loaderClassName,
  ...props
}: ImageProps & { readonly loaderClassName?: string }): ReactNode {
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
      {!isLoaded && <Loader className={loaderClassName} />}
      {image}
    </>
  );
}
