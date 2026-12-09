import type { Metadata } from 'next';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import CheckoutView from '@/components/checkout/CheckoutView';

export const metadata: Metadata = {
  title: 'Checkout',
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="container pb-24 pt-8 md:pt-12">
      <Breadcrumbs items={[{ label: 'Bag', href: '/cart' }, { label: 'Checkout' }]} />
      <h1 className="mt-10 font-serif text-5xl font-light md:text-6xl">Checkout</h1>
      <div className="mb-10 mt-6 h-px w-12 bg-gold" />
      <CheckoutView />
    </div>
  );
}
