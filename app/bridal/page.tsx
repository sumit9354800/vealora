import type { Metadata } from 'next';
import Link from 'next/link';
import EditorialHeader from '@/components/shop/EditorialHeader';
import ShopView from '@/components/shop/ShopView';
import { getAllProducts } from '@/lib/products';
import { images } from '@/data/images';

export const metadata: Metadata = {
  title: 'The Bridal Edit',
  description: 'Bridal diamond jewellery by Vaelora: solitaires, chandbalis, collars and bangles for the wedding and beyond.',
  alternates: { canonical: '/bridal' },
  openGraph: { title: 'The Bridal Edit | Vaelora', url: '/bridal' },
};

export default function BridalPage() {
  const bridal = getAllProducts().filter((p) => p.occasion.includes('bridal'));
  return (
    <>
      <EditorialHeader
        image={images.bridal}
        crumb="Bridal"
        eyebrow="The Bridal Edit"
        title="For the day, and every day after."
        description="Heirloom-worthy diamonds designed to be worn at the wedding and long beyond it."
      />
      <section className="container grid gap-8 border-b border-gold/40 py-12 md:grid-cols-[1fr_auto] md:items-center">
        <p className="max-w-2xl font-serif text-2xl font-light leading-snug md:text-3xl">
          Every bride is different. Our bridal specialists will help you build a trousseau that reflects you, or design
          a piece from the first sketch.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Link href="/book-appointment" className="btn btn-primary">
            Book a Bridal Consultation
          </Link>
          <Link href="/custom-design" className="btn btn-outline">
            Design Your Own
          </Link>
        </div>
      </section>
      <div className="container py-12 md:py-16">
        <ShopView products={bridal} />
      </div>
    </>
  );
}
