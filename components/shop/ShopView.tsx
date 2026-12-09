'use client';

import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import Drawer from '@/components/ui/Drawer';
import Filters, { emptyFilters, type FilterState } from './Filters';
import type { Product } from '@/lib/types';
import { categoryLabels, cn, metalFilterLabels, occasionLabels, stoneLabels } from '@/lib/format';

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'newest';

const sortLabels: Record<SortKey, string> = {
  featured: 'Featured',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  newest: 'Newest',
};

const PAGE_SIZE = 12;

/**
 * Client-side catalogue browser: filters, sort and "Load more".
 * Receives the full product set for the current collection from the server.
 */
export default function ShopView({
  products,
  initialFilters,
  initialSort = 'featured',
  hideCategory = false,
}: {
  products: Product[];
  initialFilters?: Partial<FilterState>;
  initialSort?: SortKey;
  hideCategory?: boolean;
}) {
  const bounds = useMemo(() => {
    const prices = products.map((p) => p.price);
    return { min: Math.floor(Math.min(...prices) / 1000) * 1000, max: Math.ceil(Math.max(...prices) / 1000) * 1000 };
  }, [products]);

  const blank = useMemo(() => emptyFilters(bounds), [bounds]);
  const [filters, setFilters] = useState<FilterState>({ ...blank, ...initialFilters });
  const [sort, setSort] = useState<SortKey>(initialSort);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Reset pagination when filters or sort change
  useEffect(() => setVisible(PAGE_SIZE), [filters, sort]);

  const filtered = useMemo(() => {
    const list = products.filter(
      (p) =>
        (!filters.categories.length || filters.categories.includes(p.category)) &&
        (!filters.metals.length || filters.metals.includes(p.metal)) &&
        (!filters.stones.length || filters.stones.includes(p.stone)) &&
        (!filters.occasions.length || p.occasion.some((o) => filters.occasions.includes(o))) &&
        p.price >= filters.price[0] &&
        p.price <= filters.price[1],
    );
    switch (sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'newest':
        return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      default:
        // Featured: bestsellers first, then new, then the rest
        return [...list].sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller) || Number(b.isNew) - Number(a.isNew));
    }
  }, [products, filters, sort]);

  const shown = filtered.slice(0, visible);

  /* Active filter chips */
  const chips: { label: string; remove: () => void }[] = [
    ...filters.categories.map((c) => ({
      label: categoryLabels[c],
      remove: () => setFilters((f) => ({ ...f, categories: f.categories.filter((x) => x !== c) })),
    })),
    ...filters.metals.map((m) => ({
      label: metalFilterLabels[m],
      remove: () => setFilters((f) => ({ ...f, metals: f.metals.filter((x) => x !== m) })),
    })),
    ...filters.stones.map((s) => ({
      label: stoneLabels[s],
      remove: () => setFilters((f) => ({ ...f, stones: f.stones.filter((x) => x !== s) })),
    })),
    ...filters.occasions.map((o) => ({
      label: occasionLabels[o],
      remove: () => setFilters((f) => ({ ...f, occasions: f.occasions.filter((x) => x !== o) })),
    })),
  ];
  const priceActive = filters.price[0] > bounds.min || filters.price[1] < bounds.max;
  const activeCount = chips.length + (priceActive ? 1 : 0);

  const filtersPanel = (
    <Filters
      value={filters}
      onChange={setFilters}
      bounds={bounds}
      hideCategory={hideCategory}
      products={products}
    />
  );

  return (
    <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[260px_minmax(0,1fr)] xl:gap-16">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block" aria-label="Filters">
        <div className="sticky top-28">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="label text-charcoal">Refine</h2>
            {activeCount > 0 && (
              <button onClick={() => setFilters(blank)} className="label link-underline text-gold-dark">
                Clear all
              </button>
            )}
          </div>
          {filtersPanel}
        </div>
      </aside>

      <div>
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 border-y border-gold/40 py-3 lg:border-t-0 lg:pt-0">
          <button
            className="label flex items-center gap-2 lg:hidden"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open filters${activeCount ? `, ${activeCount} active` : ''}`}
          >
            <SlidersHorizontal size={16} strokeWidth={1.25} /> Filter {activeCount > 0 && `(${activeCount})`}
          </button>
          <p className="hidden text-xs text-charcoal-soft lg:block" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
          </p>
          <label className="flex items-center gap-2">
            <span className="label hidden text-charcoal-soft sm:inline">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="cursor-pointer border-none bg-transparent py-1 pr-6 text-xs uppercase tracking-[0.15em] focus:outline-none"
              aria-label="Sort products"
            >
              {Object.entries(sortLabels).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Active chips */}
        {(chips.length > 0 || priceActive) && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Active filters">
            {chips.map((c) => (
              <li key={c.label}>
                <button
                  onClick={c.remove}
                  className="flex items-center gap-1.5 border border-gold/60 px-3 py-1.5 text-[11px] tracking-wide hover:bg-gold/20"
                  aria-label={`Remove filter ${c.label}`}
                >
                  {c.label} <X size={12} strokeWidth={1.5} />
                </button>
              </li>
            ))}
            {priceActive && (
              <li>
                <button
                  onClick={() => setFilters((f) => ({ ...f, price: [bounds.min, bounds.max] }))}
                  className="flex items-center gap-1.5 border border-gold/60 px-3 py-1.5 text-[11px] tracking-wide hover:bg-gold/20"
                  aria-label="Remove price filter"
                >
                  Price range <X size={12} strokeWidth={1.5} />
                </button>
              </li>
            )}
          </ul>
        )}

        <p className="mt-5 text-xs text-charcoal-soft lg:hidden" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
        </p>

        {/* Grid */}
        {shown.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-3xl">No pieces match these filters</p>
            <p className="mt-3 text-sm text-charcoal-soft">Try removing a filter, or speak with us about a custom design.</p>
            <button onClick={() => setFilters(blank)} className="btn btn-outline mt-8">
              Clear filters
            </button>
          </div>
        ) : (
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 md:grid-cols-3 2xl:grid-cols-4">
            {shown.map((p, i) => (
              <li key={p.id} className="animate-fade-in">
                <ProductCard product={p} priority={i < 4} />
              </li>
            ))}
          </ul>
        )}

        {/* Load more */}
        {filtered.length > shown.length && (
          <div className="mt-16 flex flex-col items-center gap-4">
            <p className="text-xs text-charcoal-soft">
              Showing {shown.length} of {filtered.length}
            </p>
            <div className="h-px w-40 bg-gold/30">
              <div className="h-px bg-gold-dark" style={{ width: `${(shown.length / filtered.length) * 100}%` }} />
            </div>
            <button onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn btn-outline mt-2">
              Load More
            </button>
          </div>
        )}
      </div>

      {/* Mobile filter drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        side="left"
        title="Filter"
        footer={
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => setFilters(blank)} className={cn('btn btn-outline', !activeCount && 'opacity-50')}>
              Clear
            </button>
            <button onClick={() => setDrawerOpen(false)} className="btn btn-primary">
              Show {filtered.length}
            </button>
          </div>
        }
      >
        <div className="px-6 pb-6">{filtersPanel}</div>
      </Drawer>
    </div>
  );
}
