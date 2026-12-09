import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import Reveal from '@/components/ui/Reveal';
import { images } from '@/data/images';

/** Split image / text brand story on emerald. */
export default function BrandStory() {
  return (
    <section className="bg-emerald text-ivory" aria-labelledby="brand-story">
      <div className="grid md:grid-cols-2">
        <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[680px]">
          <SafeImage src={images.story.src} alt={images.story.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="flex items-center px-6 py-16 md:px-16 md:py-24 xl:px-24">
          <Reveal className="max-w-lg">
            <p className="label text-gold">Our Story</p>
            <h2 id="brand-story" className="mt-5 font-serif text-4xl font-light leading-[1.1] md:text-5xl">
              Made slowly, <em className="italic text-gold">by hand,</em> in India.
            </h2>
            <div className="mt-8 h-px w-12 bg-gold" />
            <p className="mt-8 leading-relaxed text-ivory/80">
              Vaelora began with a simple belief: that fine jewellery should feel personal long before it becomes an
              heirloom. Each piece is drawn, set and polished by master karigars, with stones we can trace and gold we
              hallmark without exception.
            </p>
            <p className="mt-5 leading-relaxed text-ivory/80">
              The result is jewellery that is quiet in design and lasting in craft, made for the woman who already knows
              what she likes.
            </p>
            <Link href="/our-story" className="btn btn-outline-light mt-10">
              Discover Vaelora
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
