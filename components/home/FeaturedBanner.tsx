import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import Reveal from '@/components/ui/Reveal';
import { images } from '@/data/images';

/** Full-bleed featured collection banner: The Bridal Edit. */
export default function FeaturedBanner() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="bridal-edit">
      <div className="relative h-[78svh] min-h-[520px] md:h-[84vh]">
        <SafeImage src={images.bridal.src} alt={images.bridal.alt} fill sizes="100vw" className="object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald/85 via-emerald/20 to-transparent" />
        <div className="container relative flex h-full items-end pb-14 md:pb-20">
          <Reveal className="max-w-xl text-ivory">
            <p className="label text-gold">The Bridal Edit</p>
            <h2 id="bridal-edit" className="mt-4 font-serif text-5xl font-light leading-none md:text-7xl">
              For the day, <br />
              <em className="italic">and every day after.</em>
            </h2>
            <p className="mt-6 max-w-md text-ivory/85">
              Diamond collars, chandbalis and solitaires designed to be worn at the wedding and long beyond it.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/bridal" className="btn btn-gold">
                Explore the Edit
              </Link>
              <Link href="/book-appointment" className="btn btn-outline-light">
                Bridal Consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
