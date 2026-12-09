import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { collectionNav } from '@/data/site';
import { images } from '@/data/images';

/** Shop by category — 5 tiles (2-col mobile with a full-width first tile, 5-col desktop). */
export default function CategoryGrid() {
  return (
    <section className="section container" aria-labelledby="shop-by-category">
      <SectionHeading eyebrow="Shop by Category" title="Find your piece" id="shop-by-category" />
      <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-5 md:gap-5">
        {collectionNav.map((c, i) => {
          const img = images.categories[c.category];
          return (
            <Reveal as="li" key={c.category} delay={i * 0.08} className={i === 0 ? 'col-span-2 md:col-span-1' : ''}>
              <Link href={`/collections/${c.category}`} className="group block">
                <div className={`relative overflow-hidden bg-ivory-dark ${i === 0 ? 'aspect-[16/10] md:aspect-[3/4]' : 'aspect-[3/4]'}`}>
                  <SafeImage
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-cover transition-transform duration-900 ease-lux group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-center justify-center gap-3">
                  <span className="h-px w-4 bg-gold transition-all duration-600 group-hover:w-8" aria-hidden />
                  <span className="label text-charcoal">{c.label}</span>
                  <span className="h-px w-4 bg-gold transition-all duration-600 group-hover:w-8" aria-hidden />
                </div>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
