'use client';

import type { Category, Metal, Occasion, Product, Stone } from '@/lib/types';
import { categoryLabels, cn, formatPrice, metalFilterLabels, occasionLabels, stoneLabels } from '@/lib/format';
import Accordion from '@/components/ui/Accordion';

export interface FilterState {
  categories: Category[];
  metals: Metal[];
  stones: Stone[];
  occasions: Occasion[];
  price: [number, number];
}

export const emptyFilters = (bounds: { min: number; max: number }): FilterState => ({
  categories: [],
  metals: [],
  stones: [],
  occasions: [],
  price: [bounds.min, bounds.max],
});

function toggle<T>(list: T[], v: T) {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

function CheckList<T extends string>({
  options,
  labels,
  selected,
  onToggle,
  counts,
  name,
}: {
  options: T[];
  labels: Record<T, string>;
  selected: T[];
  onToggle: (v: T) => void;
  counts: Record<string, number>;
  name: string;
}) {
  return (
    <ul className="space-y-3">
      {options.map((o) => {
        const checked = selected.includes(o);
        const id = `${name}-${o}`;
        return (
          <li key={o}>
            <label htmlFor={id} className="group flex cursor-pointer items-center gap-3 text-sm text-charcoal">
              <input id={id} type="checkbox" checked={checked} onChange={() => onToggle(o)} className="peer sr-only" />
              <span
                className={cn(
                  'flex h-4 w-4 shrink-0 items-center justify-center border transition-colors duration-400 peer-focus-visible:ring-1 peer-focus-visible:ring-gold-dark',
                  checked ? 'border-emerald bg-emerald' : 'border-charcoal/30 group-hover:border-gold',
                )}
                aria-hidden
              >
                {checked && <span className="h-1.5 w-1.5 bg-gold" />}
              </span>
              <span className="flex-1">{labels[o]}</span>
              <span className="text-xs text-charcoal-soft">{counts[o] ?? 0}</span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}

/** Filter controls, used both in the desktop sidebar and the mobile drawer. */
export default function Filters({
  value,
  onChange,
  bounds,
  hideCategory,
  products,
}: {
  value: FilterState;
  onChange: (f: FilterState) => void;
  bounds: { min: number; max: number };
  hideCategory?: boolean;
  products: Product[];
}) {
  const count = (key: 'category' | 'metal' | 'stone') =>
    products.reduce<Record<string, number>>((acc, p) => ({ ...acc, [p[key]]: (acc[p[key]] ?? 0) + 1 }), {});
  const occasionCounts = products.reduce<Record<string, number>>((acc, p) => {
    p.occasion.forEach((o) => (acc[o] = (acc[o] ?? 0) + 1));
    return acc;
  }, {});

  const step = 1000;
  const [lo, hi] = value.price;

  const items = [
    ...(hideCategory
      ? []
      : [
          {
            title: 'Category',
            content: (
              <CheckList
                name="cat"
                options={Object.keys(categoryLabels) as Category[]}
                labels={categoryLabels}
                selected={value.categories}
                counts={count('category')}
                onToggle={(v) => onChange({ ...value, categories: toggle(value.categories, v) })}
              />
            ),
          },
        ]),
    {
      title: 'Metal',
      content: (
        <CheckList
          name="metal"
          options={['18k-gold', '14k-gold', 'platinum', 'rose-gold'] as Metal[]}
          labels={metalFilterLabels}
          selected={value.metals}
          counts={count('metal')}
          onToggle={(v) => onChange({ ...value, metals: toggle(value.metals, v) })}
        />
      ),
    },
    {
      title: 'Stone',
      content: (
        <CheckList
          name="stone"
          options={['diamond', 'lab-grown-diamond', 'gemstone', 'none'] as Stone[]}
          labels={stoneLabels}
          selected={value.stones}
          counts={count('stone')}
          onToggle={(v) => onChange({ ...value, stones: toggle(value.stones, v) })}
        />
      ),
    },
    {
      title: 'Price',
      content: (
        <div className="pt-2">
          <div className="relative h-6">
            <div className="absolute top-1/2 h-px w-full -translate-y-1/2 bg-charcoal/20" />
            <div
              className="absolute top-1/2 h-px -translate-y-1/2 bg-gold-dark"
              style={{
                left: `${((lo - bounds.min) / (bounds.max - bounds.min)) * 100}%`,
                right: `${100 - ((hi - bounds.min) / (bounds.max - bounds.min)) * 100}%`,
              }}
            />
            <input
              type="range"
              className="range absolute inset-0 w-full"
              min={bounds.min}
              max={bounds.max}
              step={step}
              value={lo}
              onChange={(e) => onChange({ ...value, price: [Math.min(Number(e.target.value), hi - step), hi] })}
              aria-label="Minimum price"
              aria-valuetext={formatPrice(lo)}
            />
            <input
              type="range"
              className="range absolute inset-0 w-full"
              min={bounds.min}
              max={bounds.max}
              step={step}
              value={hi}
              onChange={(e) => onChange({ ...value, price: [lo, Math.max(Number(e.target.value), lo + step)] })}
              aria-label="Maximum price"
              aria-valuetext={formatPrice(hi)}
            />
          </div>
          <div className="mt-3 flex justify-between text-xs text-charcoal-soft">
            <span>{formatPrice(lo)}</span>
            <span>{formatPrice(hi)}</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Occasion',
      content: (
        <CheckList
          name="occasion"
          options={Object.keys(occasionLabels) as Occasion[]}
          labels={occasionLabels}
          selected={value.occasions}
          counts={occasionCounts}
          onToggle={(v) => onChange({ ...value, occasions: toggle(value.occasions, v) })}
        />
      ),
    },
  ];

  return <Accordion items={items} defaultOpen={[0, 1, 2, 3]} multiple />;
}
