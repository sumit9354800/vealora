'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import SafeImage from '@/components/ui/SafeImage';
import { images } from '@/data/images';

/** Full-screen editorial hero. */
export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative h-[calc(100svh-6.5rem)] min-h-[560px] overflow-hidden bg-emerald md:h-[calc(100svh-7.5rem)]">
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <SafeImage
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      {/* Soft gradient for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-emerald/85 via-emerald/30 to-emerald/10 md:bg-gradient-to-r md:from-emerald/80 md:via-emerald/35 md:to-transparent" />

      <div className="container relative flex h-full items-end pb-16 md:items-center md:pb-0">
        <div className="max-w-xl text-ivory">
          <motion.p {...fade(0.2)} className="label text-gold">
            Fine Jewellery · Made in India
          </motion.p>
          <motion.h1 {...fade(0.35)} className="mt-5 font-serif text-[52px] font-light leading-[0.95] md:text-[88px]">
            Jewellery, <em className="font-light italic text-gold">refined.</em>
          </motion.h1>
          <motion.p {...fade(0.5)} className="mt-6 max-w-md text-[15px] leading-relaxed text-ivory/85 md:text-base">
            Certified diamonds and hallmarked gold, shaped with restraint in our Mumbai atelier. Pieces made to be worn,
            and kept.
          </motion.p>
          <motion.div {...fade(0.65)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/collections" className="btn btn-gold">
              Shop Collections
            </Link>
            <Link href="/book-appointment" className="btn btn-outline-light">
              Book a Consultation
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
