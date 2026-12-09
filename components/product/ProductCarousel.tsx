'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import type { Product } from '@/lib/types';
import { cn } from '@/lib/format';

/**
 * Horizontally scrolling product row with CSS scroll-snap (native swipe on
 * mobile) and arrow controls on larger screens.
 */
export default function ProductCarousel({ products, label }: { products: Product[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    el?.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 md:mx-0 md:gap-6 md:px-0"
      >
        {products.map((p) => (
          <li key={p.id} className="w-[68%] shrink-0 snap-start sm:w-[42%] md:w-[31%] xl:w-[23.5%]">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
      <div className="mt-8 hidden justify-center gap-3 md:flex">
        {[
          { dir: -1 as const, can: canPrev, Icon: ChevronLeft, label: 'Previous' },
          { dir: 1 as const, can: canNext, Icon: ChevronRight, label: 'Next' },
        ].map(({ dir, can, Icon, label: l }) => (
          <button
            key={l}
            onClick={() => scroll(dir)}
            disabled={!can}
            aria-label={`${l} products`}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full border border-gold transition-colors duration-400',
              can ? 'hover:bg-gold hover:text-emerald' : 'opacity-30',
            )}
          >
            <Icon size={18} strokeWidth={1.25} />
          </button>
        ))}
      </div>
    </div>
  );
}
