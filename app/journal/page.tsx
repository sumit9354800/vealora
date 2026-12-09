import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';
import SafeImage from '@/components/ui/SafeImage';
import Reveal from '@/components/ui/Reveal';
import { posts } from '@/data/journal';
import { images } from '@/data/images';

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Guides from Vaelora on ring sizing, the diamond 4Cs and caring for fine jewellery.',
  alternates: { canonical: '/journal' },
  openGraph: { title: 'Journal | Vaelora', url: '/journal' },
};

const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function JournalPage() {
  const [lead, ...rest] = posts;
  return (
    <>
      <PageHeader crumb="Journal" eyebrow="The Journal" title="Notes on jewellery" intro="Guides, care and the quiet details behind each piece." />

      <section className="container pb-24">
        {/* Lead post */}
        <Reveal>
          <Link href={`/journal/${lead.slug}`} className="group grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <div className="relative aspect-[4/3] overflow-hidden bg-ivory-dark">
              <SafeImage
                src={images.journal[lead.slug].src}
                alt={images.journal[lead.slug].alt}
                fill
                priority
                sizes="(max-width:768px) 100vw, 50vw"
                className="object-cover transition-transform duration-900 ease-lux group-hover:scale-105"
              />
            </div>
            <div>
              <p className="eyebrow">
                {lead.category} · {lead.readTime}
              </p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-tight transition-colors duration-400 group-hover:text-gold-dark md:text-5xl">
                {lead.title}
              </h2>
              <p className="mt-4 leading-relaxed text-charcoal-soft">{lead.excerpt}</p>
              <p className="mt-6 text-xs text-charcoal-soft">
                <time dateTime={lead.date}>{fmt.format(new Date(lead.date))}</time>
              </p>
            </div>
          </Link>
        </Reveal>

        <div className="my-16 h-px bg-gold/40" />

        <ul className="grid gap-12 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.1}>
              <Link href={`/journal/${p.slug}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden bg-ivory-dark">
                  <SafeImage
                    src={images.journal[p.slug].src}
                    alt={images.journal[p.slug].alt}
                    fill
                    sizes="(max-width:768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-900 ease-lux group-hover:scale-105"
                  />
                </div>
                <p className="eyebrow mt-6">
                  {p.category} · {p.readTime}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-light transition-colors duration-400 group-hover:text-gold-dark">
                  {p.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">{p.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
