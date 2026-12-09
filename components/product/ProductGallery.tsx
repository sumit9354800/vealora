'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SafeImage from '@/components/ui/SafeImage';
import type { ProductImage } from '@/lib/types';
import { cn } from '@/lib/format';

/**
 * Main image with thumbnails. On pointer devices, hovering zooms 2x and
 * follows the cursor. On touch, a tap toggles zoom.
 */
export default function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const current = images[index];

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {/* Thumbnails */}
      <ul className="no-scrollbar flex gap-3 overflow-x-auto md:w-20 md:flex-col" aria-label={`${name} images`}>
        {images.map((img, i) => (
          <li key={img.src + i} className="shrink-0">
            <button
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-current={i === index}
              className={cn(
                'relative block h-20 w-16 overflow-hidden bg-ivory-dark transition-opacity duration-400 md:h-24 md:w-20',
                i === index ? 'ring-1 ring-gold ring-offset-2 ring-offset-ivory' : 'opacity-60 hover:opacity-100',
              )}
            >
              <SafeImage src={img.src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>

      {/* Main image */}
      <div
        className={cn(
          'relative aspect-[4/5] min-w-0 flex-1 overflow-hidden bg-ivory-dark',
          zoom ? 'cursor-zoom-out' : 'cursor-zoom-in',
        )}
        onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={onMove}
        onClick={(e) => {
          onMove(e);
          setZoom((z) => !z);
        }}
        role="img"
        aria-label={`${current.alt}. Hover or tap to zoom.`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <SafeImage
              src={current.src}
              alt={current.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-600 ease-lux"
              style={{ transform: zoom ? 'scale(2)' : 'scale(1)', transformOrigin: origin }}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
