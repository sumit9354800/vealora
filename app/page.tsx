import Link from 'next/link';
import Hero from '@/components/home/Hero';
import CategoryGrid from '@/components/home/CategoryGrid';
import BrandStory from '@/components/home/BrandStory';
import FeaturedBanner from '@/components/home/FeaturedBanner';
import WhyVaelora from '@/components/home/WhyVaelora';
import Testimonials from '@/components/home/Testimonials';
import InstaGallery from '@/components/home/InstaGallery';
import NewsletterSection from '@/components/home/NewsletterSection';
import ProductCarousel from '@/components/product/ProductCarousel';
import ProductCard from '@/components/product/ProductCard';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { getBestsellers, getNewArrivals } from '@/lib/products';

export default function HomePage() {
  const newArrivals = getNewArrivals(8);
  const bestsellers = getBestsellers(8);

  return (
    <>
      <Hero />
      <CategoryGrid />

      {/* New Arrivals */}
      <section className="section border-t border-gold/40" aria-labelledby="new-arrivals">
        <div className="container">
          <div className="mb-12 flex flex-col items-center gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Just Arrived" title="New Arrivals" id="new-arrivals" align="left" className="text-center md:text-left" />
            <Link href="/collections?sort=newest" className="label link-underline text-gold-dark">
              View all new
            </Link>
          </div>
          <ProductCarousel products={newArrivals} label="New arrivals" />
        </div>
      </section>

      <BrandStory />

      {/* Bestsellers */}
      <section className="section container" aria-labelledby="bestsellers">
        <SectionHeading eyebrow="Most Loved" title="Bestsellers" id="bestsellers" intro="The pieces our clients return to, again and again." />
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-16 md:gap-x-6 lg:grid-cols-4">
          {bestsellers.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 4) * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-14 text-center">
          <Link href="/collections" className="btn btn-outline">
            Shop All Jewellery
          </Link>
        </div>
      </section>

      <FeaturedBanner />
      <WhyVaelora />
      <Testimonials />
      <InstaGallery />
      <NewsletterSection />
    </>
  );
}
