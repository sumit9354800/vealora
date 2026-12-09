import type { Metadata } from 'next';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import WishlistView from '@/components/product/WishlistView';

export const metadata: Metadata = {
  title: 'Wishlist',
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <div className="container pb-24 pt-8 md:pt-12">
      <Breadcrumbs items={[{ label: 'Wishlist' }]} />
      <h1 className="mt-10 font-serif text-5xl font-light md:text-6xl">Wishlist</h1>
      <div className="mb-10 mt-6 h-px w-12 bg-gold" />
      <WishlistView />
    </div>
  );
}
