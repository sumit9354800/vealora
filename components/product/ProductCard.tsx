'use client';

import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import WishlistButton from './WishlistButton';
import { formatPrice, metalLabels } from '@/lib/format';
import { useUI } from '@/store/ui';
import type { Product } from '@/lib/types';

const sizes = '(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw';

/**
 * Product tile: primary image cross-fades to the second image on hover,
 * with a wishlist heart and a Quick View trigger (desktop).
 */
export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const openQuickView = useUI((s) => s.openQuickView);
  const [first, second] = product.images;

  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory-dark">
        <Link href={`/product/${product.slug}`} className="absolute inset-0" tabIndex={-1} aria-hidden>
          <SafeImage
            src={first.src}
            alt={first.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition-all duration-900 ease-lux group-hover:scale-105"
          />
          {second && (
            <SafeImage
              src={second.src}
              alt=""
              fill
              sizes={sizes}
              className="object-cover opacity-0 transition-all duration-900 ease-lux group-hover:scale-105 group-hover:opacity-100"
            />
          )}
        </Link>

        {(product.isNew || product.compareAtPrice) && (
          <span className="pointer-events-none absolute left-3 top-3 bg-ivory/90 px-2.5 py-1 text-[9px] uppercase tracking-label text-charcoal">
            {product.compareAtPrice ? 'Special Price' : 'New'}
          </span>
        )}

        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="absolute right-3 top-3 rounded-full bg-ivory/80 p-2 hover:bg-ivory"
        />

        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="absolute inset-x-3 bottom-3 hidden translate-y-2 bg-ivory/95 py-3 text-[10px] uppercase tracking-label text-charcoal opacity-0 transition-all duration-600 ease-lux hover:bg-emerald hover:text-ivory focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:block"
          aria-label={`Quick view ${product.name}`}
        >
          Quick View
        </button>
      </div>

      <div className="mt-4 text-center">
        <h3 className="font-serif text-lg leading-snug md:text-xl">
          <Link href={`/product/${product.slug}`} className="hover:text-gold-dark">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-[11px] uppercase tracking-[0.15em] text-charcoal-soft">{metalLabels[product.metal]}</p>
        <p className="mt-2 text-sm">
          {formatPrice(product.price)}
          {product.compareAtPrice && (
            <span className="ml-2 text-charcoal-soft line-through">
              <span className="sr-only">Was </span>
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </p>
      </div>
    </article>
  );
}
