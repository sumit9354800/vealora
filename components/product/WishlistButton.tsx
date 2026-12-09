'use client';

import { Heart } from 'lucide-react';
import { useWishlist } from '@/store/wishlist';
import { useHydrated } from '@/lib/hooks';
import { cn } from '@/lib/format';

/** Heart toggle; filled gold when saved. */
export default function WishlistButton({
  productId,
  productName,
  className,
  withLabel = false,
}: {
  productId: string;
  productName: string;
  className?: string;
  withLabel?: boolean;
}) {
  const hydrated = useHydrated();
  const toggle = useWishlist((s) => s.toggle);
  const saved = useWishlist((s) => s.ids.includes(productId)) && hydrated;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(productId);
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${productName} from wishlist` : `Add ${productName} to wishlist`}
      className={cn('inline-flex items-center gap-2 transition-colors duration-400', className)}
    >
      <Heart
        size={18}
        strokeWidth={1.25}
        className={cn('transition-colors duration-400', saved ? 'fill-gold text-gold' : 'text-charcoal')}
      />
      {withLabel && <span>{saved ? 'Saved to Wishlist' : 'Add to Wishlist'}</span>}
    </button>
  );
}
