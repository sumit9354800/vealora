'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { testimonials } from '@/data/site';
import { cn } from '@/lib/format';

/** Minimal testimonial slider — auto-advances, pauses on hover/focus. */
export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % testimonials.length), 7000);
    return () => clearInterval(t);
  }, [paused]);

  const t = testimonials[i];

  return (
    <section
      className="section container text-center"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <p className="eyebrow">In Their Words</p>
      <div className="relative mx-auto mt-10 min-h-[220px] max-w-3xl md:min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
          >
            <span className="font-serif text-6xl leading-none text-gold" aria-hidden>
              “
            </span>
            <blockquote className="font-serif text-2xl font-light italic leading-snug md:text-[34px]">{t.quote}</blockquote>
            <figcaption className="label mt-8 text-charcoal-soft">
              {t.name} · {t.city}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-10 flex justify-center gap-3">
        {testimonials.map((_, n) => (
          <button
            key={n}
            onClick={() => setI(n)}
            aria-label={`Show testimonial ${n + 1}`}
            aria-current={n === i}
            className="p-2"
          >
            <span className={cn('block h-px transition-all duration-600', n === i ? 'w-10 bg-gold-dark' : 'w-5 bg-charcoal/30')} />
          </button>
        ))}
      </div>
    </section>
  );
}
