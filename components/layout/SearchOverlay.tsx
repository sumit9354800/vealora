'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { getAllProducts } from '@/lib/products';
import { categoryLabels, formatPrice, metalLabels, stoneLabels } from '@/lib/format';
import { useUI } from '@/store/ui';
import { useEscape, useLockBody } from '@/lib/hooks';
import SafeImage from '@/components/ui/SafeImage';

const suggestions = ['Solitaire', 'Studs', 'Bridal', 'Lab-grown', 'Rose gold', 'Tennis'];

/** Full-width search overlay with live product filtering. */
export default function SearchOverlay() {
  const { searchOpen, closeSearch } = useUI();
  const [q, setQ] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  useLockBody(searchOpen);
  useEscape(searchOpen, closeSearch);

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 50);
    else setQ('');
  }, [searchOpen]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2) return [];
    return getAllProducts()
      .filter((p) =>
        [p.name, p.category, metalLabels[p.metal], stoneLabels[p.stone], p.description, ...p.tags, ...p.occasion]
          .join(' ')
          .toLowerCase()
          .includes(term),
      )
      .slice(0, 8);
  }, [q]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-[75] overflow-y-auto bg-ivory"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="container py-6 md:py-10">
            <div className="flex justify-end">
              <button onClick={closeSearch} aria-label="Close search" className="p-2 hover:text-gold-dark">
                <X size={24} strokeWidth={1.25} />
              </button>
            </div>
            <div className="mx-auto mt-4 max-w-3xl">
              <label htmlFor="site-search" className="eyebrow">
                Search Vaelora
              </label>
              <div className="mt-4 flex items-center gap-4 border-b border-gold pb-3">
                <Search size={22} strokeWidth={1.25} className="text-gold-dark" />
                <input
                  ref={inputRef}
                  id="site-search"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Rings, diamonds, gifts…"
                  className="w-full bg-transparent font-serif text-2xl font-light placeholder:text-charcoal-soft/50 focus:outline-none md:text-4xl"
                  autoComplete="off"
                />
              </div>

              {q.trim().length < 2 ? (
                <div className="mt-8">
                  <p className="label mb-4 text-charcoal-soft">Popular searches</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => setQ(s)}
                        className="rounded-sm border border-gold/50 px-4 py-2 text-xs tracking-wide transition-colors duration-400 hover:bg-gold hover:text-emerald"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-8" aria-live="polite">
                  <p className="label mb-6 text-charcoal-soft">
                    {results.length} {results.length === 1 ? 'result' : 'results'}
                  </p>
                  {results.length === 0 ? (
                    <p className="text-charcoal-soft">
                      Nothing matched “{q}”. Try a category such as rings or necklaces.
                    </p>
                  ) : (
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
                      {results.map((p) => (
                        <li key={p.id}>
                          <Link href={`/product/${p.slug}`} onClick={closeSearch} className="group block">
                            <div className="relative aspect-square overflow-hidden bg-ivory-dark">
                              <SafeImage
                                src={p.images[0].src}
                                alt={p.images[0].alt}
                                fill
                                sizes="(max-width:768px) 50vw, 200px"
                                className="object-cover transition-transform duration-900 ease-lux group-hover:scale-105"
                              />
                            </div>
                            <p className="mt-3 font-serif text-lg leading-tight">{p.name}</p>
                            <p className="mt-1 text-xs text-charcoal-soft">
                              {categoryLabels[p.category]} · {formatPrice(p.price)}
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
