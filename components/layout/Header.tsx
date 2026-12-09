'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
import { mainNav } from '@/data/site';
import { useCart, selectCount } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import { useUI } from '@/store/ui';
import { useHydrated } from '@/lib/hooks';
import { cn } from '@/lib/format';
import MegaMenu from './MegaMenu';

/**
 * Sticky header: left nav, centred wordmark, right icon actions.
 * Collections opens a mega-menu on hover / focus (desktop).
 */
export default function Header() {
  const hydrated = useHydrated();
  const count = useCart(selectCount);
  const wishCount = useWishlist((s) => s.ids.length);
  const { openCart, openSearch, openMenu } = useUI();
  const pathname = usePathname();

  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mega-menu on route change
  useEffect(() => setMegaOpen(false), [pathname]);

  const showMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const hideMega = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 150);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b bg-ivory/95 backdrop-blur-sm transition-colors duration-600',
        scrolled ? 'border-gold/40' : 'border-transparent',
      )}
      onMouseLeave={hideMega}
    >
      <div className="container grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-20">
        {/* Left: nav (desktop) / menu button (mobile) */}
        <div className="flex items-center">
          <button
            className="-ml-2 p-2 lg:hidden"
            aria-label="Open menu"
            onClick={openMenu}
          >
            <Menu size={22} strokeWidth={1.25} />
          </button>
          <button className="p-2 lg:hidden" aria-label="Search" onClick={openSearch}>
            <Search size={20} strokeWidth={1.25} />
          </button>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {mainNav.map((item) => (
                <li
                  key={item.href}
                  onMouseEnter={item.mega ? showMega : () => setMegaOpen(false)}
                  onFocus={item.mega ? showMega : undefined}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      'label link-underline py-2 text-charcoal transition-colors hover:text-gold-dark',
                      pathname.startsWith(item.href) && 'text-gold-dark',
                    )}
                    aria-haspopup={item.mega ? 'true' : undefined}
                    aria-expanded={item.mega ? megaOpen : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Centre: wordmark */}
        <Link
          href="/"
          aria-label="Vaelora home"
          className="font-serif text-[22px] font-normal tracking-[0.35em] text-charcoal md:text-[28px]"
          onMouseEnter={() => setMegaOpen(false)}
        >
          VAELORA
        </Link>

        {/* Right: actions */}
        <div className="flex items-center justify-end gap-0.5 md:gap-2" onMouseEnter={() => setMegaOpen(false)}>
          <button className="hidden p-2 hover:text-gold-dark lg:block" aria-label="Search" onClick={openSearch}>
            <Search size={20} strokeWidth={1.25} />
          </button>
          <Link href="/wishlist" className="relative hidden p-2 hover:text-gold-dark sm:block" aria-label={`Wishlist${hydrated && wishCount ? `, ${wishCount} items` : ''}`}>
            <Heart size={20} strokeWidth={1.25} />
            {hydrated && wishCount > 0 && <Badge n={wishCount} />}
          </Link>
          <Link href="/contact" className="hidden p-2 hover:text-gold-dark sm:block" aria-label="Account and contact">
            <User size={20} strokeWidth={1.25} />
          </Link>
          <button
            className="relative -mr-2 p-2 hover:text-gold-dark"
            aria-label={`Open bag${hydrated && count ? `, ${count} items` : ''}`}
            onClick={openCart}
          >
            <ShoppingBag size={20} strokeWidth={1.25} />
            {hydrated && count > 0 && <Badge n={count} />}
          </button>
        </div>
      </div>

      {/* Mega-menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            className="absolute inset-x-0 top-full hidden border-b border-t border-gold/40 bg-ivory lg:block"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={showMega}
            onMouseLeave={hideMega}
          >
            <MegaMenu onNavigate={() => setMegaOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <span className="absolute right-0 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald px-1 text-[9px] font-normal text-ivory">
      {n}
    </span>
  );
}
