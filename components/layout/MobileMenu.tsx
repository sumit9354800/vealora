'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown, Heart, MessageCircle, Video } from 'lucide-react';
import Drawer from '@/components/ui/Drawer';
import { collectionNav, mainNav, site, whatsappLink } from '@/data/site';
import { useUI } from '@/store/ui';
import { cn } from '@/lib/format';

/** Slide-in navigation drawer for mobile and tablet. */
export default function MobileMenu() {
  const { menuOpen, closeMenu } = useUI();
  const [collectionsOpen, setCollectionsOpen] = useState(true);

  return (
    <Drawer open={menuOpen} onClose={closeMenu} side="left" title="Menu">
      <nav aria-label="Mobile" className="px-6 py-4">
        <ul className="divide-y divide-gold/30">
          {mainNav.map((item) =>
            item.mega ? (
              <li key={item.href} className="py-4">
                <button
                  className="flex w-full items-center justify-between font-serif text-2xl"
                  onClick={() => setCollectionsOpen((v) => !v)}
                  aria-expanded={collectionsOpen}
                >
                  {item.label}
                  <ChevronDown
                    size={18}
                    strokeWidth={1.25}
                    className={cn('transition-transform duration-400', collectionsOpen && 'rotate-180')}
                  />
                </button>
                {collectionsOpen && (
                  <ul className="mt-4 space-y-3 pl-1">
                    <li>
                      <Link href="/collections" onClick={closeMenu} className="label text-gold-dark">
                        All Jewellery
                      </Link>
                    </li>
                    {collectionNav.map((c) => (
                      <li key={c.category}>
                        <Link href={`/collections/${c.category}`} onClick={closeMenu} className="text-[15px] text-charcoal-soft">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={item.href} className="py-4">
                <Link href={item.href} onClick={closeMenu} className="block font-serif text-2xl">
                  {item.label}
                </Link>
              </li>
            ),
          )}
          {[
            ['Custom Design', '/custom-design'],
            ['Certification', '/certification'],
            ['Journal', '/journal'],
            ['Contact', '/contact'],
          ].map(([label, href]) => (
            <li key={href} className="py-3">
              <Link href={href} onClick={closeMenu} className="label text-charcoal-soft">
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 space-y-3">
          <Link href="/book-appointment" onClick={closeMenu} className="btn btn-primary w-full">
            <Video size={14} strokeWidth={1.5} /> Book a Video Consultation
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full">
            <MessageCircle size={14} strokeWidth={1.5} /> Chat on WhatsApp
          </a>
          <Link href="/wishlist" onClick={closeMenu} className="btn w-full text-charcoal">
            <Heart size={14} strokeWidth={1.5} /> Wishlist
          </Link>
        </div>
        <p className="mt-8 text-xs text-charcoal-soft">
          {site.phone} · {site.email}
        </p>
      </nav>
    </Drawer>
  );
}
