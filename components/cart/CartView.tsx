'use client';

import Link from 'next/link';
import { ShieldCheck, Truck } from 'lucide-react';
import CartLine from './CartLine';
import { useCart, selectSubtotal } from '@/store/cart';
import { useHydrated } from '@/lib/hooks';
import { estimatedDelivery, formatPrice } from '@/lib/format';

/** Full cart page: lines, order summary, estimated delivery. */
export default function CartView() {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const subtotal = useCart(selectSubtotal);

  if (!hydrated) {
    return <div className="min-h-[40vh]" aria-busy="true" />;
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center py-24 text-center">
        <p className="font-serif text-4xl font-light">Your bag is empty</p>
        <p className="mt-4 text-charcoal-soft">Discover pieces made to be worn with grace.</p>
        <Link href="/collections" className="btn btn-primary mt-10">
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
      <section aria-label="Items in your bag">
        <div className="hidden border-b border-gold/40 pb-3 md:block">
          <span className="label text-charcoal-soft">Item</span>
        </div>
        <ul className="divide-y divide-gold/30">
          {items.map((item) => (
            <li key={item.key} className="py-6 md:py-8">
              <CartLine item={item} />
            </li>
          ))}
        </ul>
        <Link href="/collections" className="label link-underline mt-6 inline-block text-gold-dark">
          Continue shopping
        </Link>
      </section>

      <aside className="h-fit bg-ivory-dark/60 p-6 md:p-8 lg:sticky lg:top-28" aria-label="Order summary">
        <h2 className="font-serif text-2xl">Order Summary</h2>
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-charcoal-soft">Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-charcoal-soft">Insured shipping</dt>
            <dd>Complimentary</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-charcoal-soft">GST (3%, included)</dt>
            <dd>{formatPrice(Math.round(subtotal - subtotal / 1.03))}</dd>
          </div>
        </dl>
        <div className="my-6 h-px bg-gold/50" />
        <div className="flex items-baseline justify-between">
          <span className="label">Total</span>
          <span className="font-serif text-3xl">{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-4 flex items-center gap-2 text-xs text-charcoal-soft">
          <Truck size={14} strokeWidth={1.25} className="text-gold-dark" /> Estimated delivery {estimatedDelivery()}
        </p>
        <Link href="/checkout" className="btn btn-primary mt-8 w-full">
          Proceed to Checkout
        </Link>
        <p className="mt-4 flex items-center justify-center gap-2 text-[11px] text-charcoal-soft">
          <ShieldCheck size={14} strokeWidth={1.25} className="text-gold-dark" /> Secure payments · UPI · Cards · COD
        </p>
      </aside>
    </div>
  );
}
