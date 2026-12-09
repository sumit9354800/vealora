'use client';

import Link from 'next/link';
import { useWishlist } from '@/store/wishlist';
import { useHydrated } from '@/lib/hooks';
import { getProductById } from '@/lib/products';
import ProductCard from './ProductCard';
import type { Product } from '@/lib/types';

/** Saved pieces, read from the persisted wishlist store. */
export default function WishlistView() {
  const hydrated = useHydrated();
  const ids = useWishlist((s) => s.ids);
  const products = ids.map(getProductById).filter(Boolean) as Product[];

  if (!hydrated) return <div className="min-h-[40vh]" aria-busy="true" />;

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <p className="font-serif text-4xl font-light">Nothing saved yet</p>
        <p className="mt-4 max-w-sm text-charcoal-soft">
          Tap the heart on any piece to keep it here. Your wishlist is saved on this device.
        </p>
        <Link href="/collections" className="btn btn-primary mt-10">
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mb-8 text-sm text-charcoal-soft">
        {products.length} saved {products.length === 1 ? 'piece' : 'pieces'}
      </p>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
        {products.map((p) => (
          <li key={p.id}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </>
  );
}
