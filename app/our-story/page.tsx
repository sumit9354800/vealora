import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';
import SafeImage from '@/components/ui/SafeImage';
import Reveal from '@/components/ui/Reveal';
import WhyVaelora from '@/components/home/WhyVaelora';
import { images } from '@/data/images';

export const metadata: Metadata = {
  title: 'Our Story',
  description: 'The story of Vaelora: modern Indian fine jewellery, made slowly by master karigars with traceable stones and hallmarked gold.',
  alternates: { canonical: '/our-story' },
  openGraph: { title: 'Our Story | Vaelora', url: '/our-story' },
};

const values = [
  { n: '01', title: 'Restraint', text: 'We design by removing. What remains is proportion, line and light.' },
  { n: '02', title: 'Provenance', text: 'Every diamond is certified and every gram of gold is hallmarked. We know where our materials come from.' },
  { n: '03', title: 'Craft', text: 'Our karigars carry generations of skill. We give them time, fair pay and the tools to do their finest work.' },
  { n: '04', title: 'Longevity', text: 'Lifetime exchange, annual cleaning and repairs. Jewellery should outlast trends, and so should our care.' },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHeader
        crumb="Our Story"
        eyebrow="Vaelora"
        title="Worn with grace."
        intro="A modern Indian jewellery house, built on the belief that the finest pieces are the ones you never want to take off."
      />

      <section className="container grid items-center gap-10 pb-20 md:grid-cols-2 md:gap-16 md:pb-28">
        <div className="relative aspect-[4/5] overflow-hidden bg-ivory-dark">
          <SafeImage src={images.story.src} alt={images.story.alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
        </div>
        <Reveal className="prose-lux max-w-lg">
          <p className="eyebrow mb-4">The Beginning</p>
          <h2 className="!mt-0">A quieter kind of luxury</h2>
          <p>
            Vaelora was founded in Mumbai by a jeweller’s daughter and a designer who shared a frustration: Indian fine
            jewellery was either heavy with ornament or thin on craft. They wanted something in between. Pieces with the
            integrity of heritage workmanship and the clarity of modern design.
          </p>
          <p>
            The name joins two ideas: <em>vaela</em>, a veil of light, and <em>ora</em>, gold. It describes what we hope
            each piece does. Catch the light softly, and stay.
          </p>
        </Reveal>
      </section>

      <section className="bg-emerald py-20 text-ivory md:py-28">
        <div className="container grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal className="order-2 max-w-lg md:order-1">
            <p className="label text-gold">Craftsmanship</p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-tight md:text-5xl">Forty hours, one ring.</h2>
            <div className="mt-6 h-px w-12 bg-gold" />
            <p className="mt-6 leading-relaxed text-ivory/80">
              Each piece begins as a hand drawing, becomes a wax model, and is cast in recycled gold or platinum. Our
              setters place every stone under magnification, then each surface is polished by hand in several stages.
              Before it leaves the atelier, the piece is weighed, hallmarked and inspected twice.
            </p>
            <p className="mt-4 leading-relaxed text-ivory/80">
              It takes longer. We think it should.
            </p>
          </Reveal>
          <div className="relative order-1 aspect-[4/5] overflow-hidden md:order-2">
            <SafeImage
              src={images.storySecondary.src}
              alt={images.storySecondary.alt}
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">What We Value</p>
          <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">Four quiet principles</h2>
        </div>
        <ul className="mt-14 grid gap-px bg-gold/40 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal as="li" key={v.n} delay={i * 0.08} className="bg-ivory p-8 md:p-10">
              <span className="font-serif text-lg text-gold-dark">{v.n}</span>
              <h3 className="mt-4 font-serif text-2xl">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">{v.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <WhyVaelora withHeading={false} />

      <section className="section container text-center">
        <h2 className="font-serif text-4xl font-light md:text-5xl">Meet us, in person or on video</h2>
        <p className="mx-auto mt-4 max-w-md text-charcoal-soft">
          Our consultants will help you choose, size and personalise, without any pressure to decide.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/book-appointment" className="btn btn-primary">
            Book a Consultation
          </Link>
          <Link href="/collections" className="btn btn-outline">
            Explore Collections
          </Link>
        </div>
      </section>
    </>
  );
}
