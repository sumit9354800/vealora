import type { Metadata } from 'next';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import CartView from '@/components/cart/CartView';

export const metadata: Metadata = {
  title: 'Your Bag',
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="container pb-24 pt-8 md:pt-12">
      <Breadcrumbs items={[{ label: 'Bag' }]} />
      <h1 className="mt-10 font-serif text-5xl font-light md:text-6xl">Your Bag</h1>
      <div className="mb-10 mt-6 h-px w-12 bg-gold" />
      <CartView />
    </div>
  );
}
