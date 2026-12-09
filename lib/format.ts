import type { Category, Metal, Occasion, Stone } from './types';

/** Formats a number as Indian Rupees with Indian digit grouping: ₹3,48,000 */
const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});
export const formatPrice = (value: number) => inr.format(value);

export const metalLabels: Record<Metal, string> = {
  '18k-gold': '18K Yellow Gold',
  '14k-gold': '14K Yellow Gold',
  platinum: 'Platinum',
  'rose-gold': '18K Rose Gold',
};

/** Short filter labels (as per the brief) */
export const metalFilterLabels: Record<Metal, string> = {
  '18k-gold': '18K Gold',
  '14k-gold': '14K Gold',
  platinum: 'Platinum',
  'rose-gold': 'Rose Gold',
};

export const stoneLabels: Record<Stone, string> = {
  diamond: 'Diamond',
  'lab-grown-diamond': 'Lab-Grown Diamond',
  gemstone: 'Gemstone',
  none: 'No Stone',
};

export const categoryLabels: Record<Category, string> = {
  rings: 'Rings',
  earrings: 'Earrings',
  necklaces: 'Necklaces',
  bangles: 'Bangles',
  pendants: 'Pendants',
};

export const occasionLabels: Record<Occasion, string> = {
  everyday: 'Everyday',
  bridal: 'Bridal',
  gifting: 'Gifting',
  festive: 'Festive',
  anniversary: 'Anniversary',
};

/**
 * Metal options on the product page adjust the price relative to the
 * metal the piece is listed in. Replace with real variant pricing later.
 */
export const metalPriceFactor: Record<Metal, number> = {
  '14k-gold': 0.9,
  '18k-gold': 1,
  'rose-gold': 1,
  platinum: 1.12,
};

export function priceForMetal(basePrice: number, baseMetal: Metal, selected: Metal) {
  const ratio = metalPriceFactor[selected] / metalPriceFactor[baseMetal];
  // Round to nearest ₹100 for clean pricing
  return Math.round((basePrice * ratio) / 100) * 100;
}

export const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(' ');

/** Estimated delivery window, skipping nothing fancy — UI only. */
export function estimatedDelivery(daysMin = 4, daysMax = 7) {
  const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' });
  const now = new Date();
  const a = new Date(now);
  a.setDate(now.getDate() + daysMin);
  const b = new Date(now);
  b.setDate(now.getDate() + daysMax);
  return `${fmt.format(a)} – ${fmt.format(b)}`;
}
