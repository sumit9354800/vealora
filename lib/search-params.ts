import type { FilterState } from '@/components/shop/Filters';
import type { SortKey } from '@/components/shop/ShopView';
import type { Metal, Occasion, Stone } from './types';

type SP = Record<string, string | string[] | undefined>;

const list = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v : v ? v.split(',') : []).filter(Boolean);

/**
 * Reads shareable filter presets from the URL, e.g.
 * /collections?metal=platinum&stone=lab-grown-diamond&sort=newest
 */
export function parseShopParams(sp: SP): { filters: Partial<FilterState>; sort: SortKey } {
  const sorts: SortKey[] = ['featured', 'price-asc', 'price-desc', 'newest'];
  const sort = sorts.includes(sp.sort as SortKey) ? (sp.sort as SortKey) : 'featured';
  const filters: Partial<FilterState> = {};
  const metals = list(sp.metal) as Metal[];
  const stones = list(sp.stone) as Stone[];
  const occasions = list(sp.occasion) as Occasion[];
  if (metals.length) filters.metals = metals;
  if (stones.length) filters.stones = stones;
  if (occasions.length) filters.occasions = occasions;
  return { filters, sort };
}
