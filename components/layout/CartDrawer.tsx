'use client';

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import Drawer from '@/components/ui/Drawer';
import CartLine from '@/components/cart/CartLine';
import { useCart, selectSubtotal } from '@/store/cart';
import { useUI } from '@/store/ui';
import { formatPrice } from '@/lib/format';

/** Slide-in mini cart. */
export default function CartDrawer() {
  const { cartOpen, closeCart } = useUI();
  const items = useCart((s) => s.items);
  const subtotal = useCart(selectSubtotal);

  return (
    <Drawer
      open={cartOpen}
      onClose={closeCart}
      title={`Your Bag (${items.reduce((n, i) => n + i.quantity, 0)})`}
      footer={
        items.length > 0 ? (
          <div>
            <div className="flex items-baseline justify-between">
              <span className="label text-charcoal-soft">Subtotal</span>
              <span className="font-serif text-2xl">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-charcoal-soft">Taxes included. Insured shipping is complimentary.</p>
            <div className="mt-5 grid gap-3">
              <Link href="/checkout" onClick={closeCart} className="btn btn-primary w-full">
                Checkout
              </Link>
              <Link href="/cart" onClick={closeCart} className="btn btn-outline w-full">
                View Bag
              </Link>
            </div>
            <p className="mt-4 flex items-center justify-center gap-2 text-[11px] text-charcoal-soft">
              <ShieldCheck size={14} strokeWidth={1.25} className="text-gold-dark" /> Secure checkout · BIS Hallmarked
            </p>
          </div>
        ) : undefined
      }
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center px-8 py-20 text-center">
          <p className="font-serif text-3xl">Your bag is empty</p>
          <p className="mt-3 text-sm text-charcoal-soft">Pieces you add will rest here until you are ready.</p>
          <Link href="/collections" onClick={closeCart} className="btn btn-primary mt-8">
            Explore Collections
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-gold/30 px-6">
          {items.map((item) => (
            <li key={item.key} className="py-5">
              <CartLine item={item} compact onNavigate={closeCart} />
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
