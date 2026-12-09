'use client';

import Link from 'next/link';
import { Minus, Plus } from 'lucide-react';
import SafeImage from '@/components/ui/SafeImage';
import { useCart } from '@/store/cart';
import { formatPrice, metalLabels } from '@/lib/format';
import type { CartItem } from '@/lib/types';

/** A single cart row, shared by the mini cart and the cart page. */
export default function CartLine({
  item,
  compact = false,
  onNavigate,
}: {
  item: CartItem;
  compact?: boolean;
  onNavigate?: () => void;
}) {
  const { setQuantity, remove } = useCart();

  return (
    <div className="flex gap-4 md:gap-6">
      <Link
        href={`/product/${item.slug}`}
        onClick={onNavigate}
        className={`relative shrink-0 overflow-hidden bg-ivory-dark ${compact ? 'h-24 w-20' : 'h-32 w-28 md:h-40 md:w-32'}`}
      >
        <SafeImage src={item.image.src} alt={item.image.alt} fill sizes="128px" className="object-cover" />
      </Link>
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link href={`/product/${item.slug}`} onClick={onNavigate} className="font-serif text-lg leading-tight hover:text-gold-dark md:text-xl">
              {item.name}
            </Link>
            <p className="mt-1 text-xs text-charcoal-soft">
              {metalLabels[item.metal]}
              {item.size ? ` · Size ${item.size}` : ''}
            </p>
          </div>
          <p className="whitespace-nowrap text-sm">{formatPrice(item.unitPrice * item.quantity)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center border border-charcoal/20" role="group" aria-label={`Quantity for ${item.name}`}>
            <button
              onClick={() => setQuantity(item.key, item.quantity - 1)}
              className="p-2 hover:text-gold-dark"
              aria-label="Decrease quantity"
            >
              <Minus size={12} strokeWidth={1.5} />
            </button>
            <span className="w-8 text-center text-sm" aria-live="polite">
              {item.quantity}
            </span>
            <button
              onClick={() => setQuantity(item.key, item.quantity + 1)}
              className="p-2 hover:text-gold-dark"
              aria-label="Increase quantity"
            >
              <Plus size={12} strokeWidth={1.5} />
            </button>
          </div>
          <button onClick={() => remove(item.key)} className="label link-underline text-charcoal-soft hover:text-charcoal">
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
