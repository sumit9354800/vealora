'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { collectionNav } from '@/data/site';
import { images } from '@/data/images';
import SafeImage from '@/components/ui/SafeImage';

/** Collections mega-menu: category list with a live image preview. */
export default function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const [active, setActive] = useState(collectionNav[0].category);
  const preview = images.categories[active];

  return (
    <div className="container grid grid-cols-12 gap-10 py-10">
      <div className="col-span-3">
        <p className="eyebrow mb-6">Collections</p>
        <ul className="space-y-4">
          {collectionNav.map((c) => (
            <li key={c.category}>
              <Link
                href={`/collections/${c.category}`}
                onMouseEnter={() => setActive(c.category)}
                onFocus={() => setActive(c.category)}
                onClick={onNavigate}
                className="group block"
              >
                <span className="font-serif text-2xl text-charcoal transition-colors duration-400 group-hover:text-gold-dark">
                  {c.label}
                </span>
                <span className="mt-0.5 block text-xs text-charcoal-soft">{c.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/collections" onClick={onNavigate} className="label link-underline mt-8 inline-block text-gold-dark">
          View all jewellery
        </Link>
      </div>

      <div className="col-span-3 border-l border-gold/40 pl-10">
        <p className="eyebrow mb-6">Discover</p>
        <ul className="space-y-3 text-sm">
          {[
            ['New Arrivals', '/collections?sort=newest'],
            ['Bestsellers', '/collections?sort=featured'],
            ['The Bridal Edit', '/bridal'],
            ['Gifts under ₹50,000', '/gifting'],
            ['Lab-Grown Diamonds', '/collections?stone=lab-grown-diamond'],
            ['Custom Design', '/custom-design'],
          ].map(([label, href]) => (
            <li key={href}>
              <Link href={href} onClick={onNavigate} className="link-underline text-charcoal-soft hover:text-charcoal">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative col-span-6 aspect-[16/9] overflow-hidden bg-ivory-dark">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SafeImage src={preview.src} alt={preview.alt} fill sizes="50vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute bottom-0 left-0 bg-ivory/90 px-5 py-3">
          <span className="label text-charcoal">{collectionNav.find((c) => c.category === active)?.label}</span>
        </div>
      </div>
    </div>
  );
}
