'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/format';

/**
 * next/image wrapper that degrades gracefully: if a remote image fails
 * (or `src` is empty) it shows a branded ivory panel with the monogram,
 * so the layout never breaks while you swap in your own photography.
 */
export default function SafeImage({ src, alt, className, ...rest }: ImageProps) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'absolute inset-0 flex items-center justify-center bg-gradient-to-br from-ivory-dark via-gold-20 to-ivory-dark',
          className,
        )}
      >
        <span className="font-serif text-4xl font-light tracking-wide2 text-gold-dark/70">V</span>
      </div>
    );
  }

  return <Image src={src} alt={alt} className={className} onError={() => setFailed(true)} {...rest} />;
}
