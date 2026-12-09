import type { Metadata } from 'next';
import EditorialHeader from '@/components/shop/EditorialHeader';
import ShopView from '@/components/shop/ShopView';
import { getAllProducts } from '@/lib/products';
import { images } from '@/data/images';
import { Gift, PenLine, Package } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Gifting',
  description: 'Fine jewellery gifts from Vaelora, presented in our signature box with a handwritten note.',
  alternates: { canonical: '/gifting' },
  openGraph: { title: 'Gifting | Vaelora', url: '/gifting' },
};

export default function GiftingPage() {
  const gifts = getAllProducts().filter((p) => p.occasion.includes('gifting'));
  const services = [
    { Icon: Package, title: 'Signature Box', text: 'Every piece arrives in our emerald keepsake box.' },
    { Icon: PenLine, title: 'Handwritten Note', text: 'Add a message at checkout; we write it by hand.' },
    { Icon: Gift, title: 'Easy Exchange', text: 'Size and style exchanges within 30 days.' },
  ];
  return (
    <>
      <EditorialHeader
        image={images.gifting}
        crumb="Gifting"
        eyebrow="Gifting"
        title="Something to keep."
        description="Considered gifts in hallmarked gold and certified diamonds, wrapped with care."
      />
      <section className="border-b border-gold/40">
        <ul className="container grid gap-8 py-12 sm:grid-cols-3">
          {services.map(({ Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <Icon size={22} strokeWidth={1} className="shrink-0 text-gold-dark" aria-hidden />
              <div>
                <h2 className="font-serif text-xl">{title}</h2>
                <p className="mt-1 text-sm text-charcoal-soft">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <div className="container py-12 md:py-16">
        <ShopView products={gifts} />
      </div>
    </>
  );
}
