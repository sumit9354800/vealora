'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { useCart } from '@/store/cart';
import { useUI } from '@/store/ui';
import { formatPrice, metalLabels, priceForMetal, cn } from '@/lib/format';
import { whatsappLink, site } from '@/data/site';
import type { Metal, Product } from '@/lib/types';
import WishlistButton from './WishlistButton';
import SizeGuide, { ringSizes } from './SizeGuide';
import { WhatsAppIcon } from '@/components/ui/Icons';

const metals: Metal[] = ['18k-gold', '14k-gold', 'rose-gold', 'platinum'];

const purityFor: Record<Metal, string> = {
  '18k-gold': '18K · 750',
  '14k-gold': '14K · 585',
  'rose-gold': '18K · 750',
  platinum: 'PT950',
};

const swatch: Record<Metal, string> = {
  '18k-gold': 'bg-[#D8B66A]',
  '14k-gold': 'bg-[#E3C98E]',
  'rose-gold': 'bg-[#D9A08B]',
  platinum: 'bg-[#D9D9D6]',
};

/**
 * Metal & purity selector, ring size, price and purchase actions.
 * Shared by the product page and the Quick View modal.
 */
export default function ProductPurchase({ product, compact = false }: { product: Product; compact?: boolean }) {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const { openCart, closeQuickView } = useUI();

  const [metal, setMetal] = useState<Metal>(product.metal);
  const [size, setSize] = useState<string>('');
  const [sizeError, setSizeError] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const needsSize = product.category === 'rings';
  const price = useMemo(() => priceForMetal(product.price, product.metal, metal), [product, metal]);
  const compareAt = product.compareAtPrice ? priceForMetal(product.compareAtPrice, product.metal, metal) : null;

  const addToCart = () => {
    if (needsSize && !size) {
      setSizeError(true);
      return false;
    }
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      metal,
      size: needsSize ? size : undefined,
      unitPrice: price,
    });
    return true;
  };

  const handleAdd = () => {
    if (addToCart()) {
      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
      closeQuickView();
      openCart();
    }
  };

  const handleBuyNow = () => {
    if (addToCart()) {
      closeQuickView();
      router.push('/checkout');
    }
  };

  const enquiry = whatsappLink(
    `Hello ${site.name}, I would like to know more about the ${product.name} (${product.sku}) in ${metalLabels[metal]}${
      size ? `, size ${size}` : ''
    }.`,
  );

  return (
    <div>
      <p className="font-serif text-3xl" aria-live="polite">
        {formatPrice(price)}
        {compareAt && (
          <span className="ml-3 text-lg text-charcoal-soft line-through">
            <span className="sr-only">Was </span>
            {formatPrice(compareAt)}
          </span>
        )}
      </p>
      <p className="mt-1 text-xs text-charcoal-soft">Inclusive of all taxes · Price varies with metal and size</p>

      {/* Metal & purity */}
      <fieldset className="mt-8">
        <legend className="label mb-3 text-charcoal">
          Metal <span className="text-charcoal-soft">— {metalLabels[metal]} ({purityFor[metal]})</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {metals.map((m) => (
            <label
              key={m}
              className={cn(
                'flex cursor-pointer items-center gap-2 rounded-sm border px-3 py-2 text-xs transition-colors duration-400',
                metal === m ? 'border-emerald bg-emerald text-ivory' : 'border-charcoal/20 hover:border-gold',
              )}
            >
              <input
                type="radio"
                name={`metal-${product.id}`}
                value={m}
                checked={metal === m}
                onChange={() => setMetal(m)}
                className="sr-only"
              />
              <span className={cn('h-3 w-3 rounded-full ring-1 ring-charcoal/10', swatch[m])} aria-hidden />
              {metalLabels[m]}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Ring size */}
      {needsSize && (
        <fieldset className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <legend className="label text-charcoal">Ring size (Indian)</legend>
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="label link-underline text-gold-dark"
            >
              Size Guide
            </button>
          </div>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-9" role="radiogroup" aria-invalid={sizeError}>
            {ringSizes.map((s) => (
              <label
                key={s.in}
                className={cn(
                  'flex cursor-pointer items-center justify-center rounded-sm border py-2.5 text-sm transition-colors duration-400',
                  size === s.in ? 'border-emerald bg-emerald text-ivory' : 'border-charcoal/20 hover:border-gold',
                )}
              >
                <input
                  type="radio"
                  name={`size-${product.id}`}
                  value={s.in}
                  checked={size === s.in}
                  onChange={() => {
                    setSize(s.in);
                    setSizeError(false);
                  }}
                  className="sr-only"
                />
                {s.in}
              </label>
            ))}
          </div>
          {sizeError && (
            <p className="mt-2 text-xs text-red-800" role="alert">
              Please select a ring size.
            </p>
          )}
          <SizeGuide open={guideOpen} onClose={() => setGuideOpen(false)} />
        </fieldset>
      )}

      {/* Actions */}
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <button onClick={handleAdd} className="btn btn-primary w-full">
          {added ? (
            <>
              <Check size={14} strokeWidth={1.5} /> Added
            </>
          ) : (
            'Add to Bag'
          )}
        </button>
        <button onClick={handleBuyNow} className="btn btn-outline w-full">
          Buy Now
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-label">
        <WishlistButton productId={product.id} productName={product.name} withLabel className="hover:text-gold-dark" />
        <a href={enquiry} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold-dark">
          <WhatsAppIcon className="h-4 w-4 text-gold-dark" /> Enquire on WhatsApp
        </a>
      </div>

      {compact && (
        <Link
          href={`/product/${product.slug}`}
          onClick={closeQuickView}
          className="label link-underline mt-8 inline-block text-gold-dark"
        >
          View full details
        </Link>
      )}
    </div>
  );
}
