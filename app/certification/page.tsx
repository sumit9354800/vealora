import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';
import SafeImage from '@/components/ui/SafeImage';
import Accordion from '@/components/ui/Accordion';
import { images } from '@/data/images';

export const metadata: Metadata = {
  title: 'Certification & Quality',
  description: 'How Vaelora certifies quality: BIS hallmarking with HUID for gold, and IGI or GIA grading for diamonds.',
  alternates: { canonical: '/certification' },
  openGraph: { title: 'Certification & Quality | Vaelora', url: '/certification' },
};

export default function CertificationPage() {
  return (
    <>
      <PageHeader
        crumb="Certification"
        eyebrow="Certification & Quality"
        title="Proof, in every piece."
        intro="Fine jewellery is a matter of trust. Here is exactly how we earn it."
      />

      <section className="container grid items-center gap-12 pb-20 md:grid-cols-2 md:gap-20">
        <div className="prose-lux">
          <p className="eyebrow">Gold</p>
          <h2 className="!mt-3">BIS Hallmarking</h2>
          <p>
            Every Vaelora piece in gold is hallmarked by a Bureau of Indian Standards (BIS) assaying centre, as required
            by Indian law. The hallmark certifies the purity of the metal and consists of three marks:
          </p>
          <ul>
            <li>The BIS logo</li>
            <li>Purity in carat and fineness, e.g. 18K750 or 14K585</li>
            <li>A unique six-digit alphanumeric HUID (Hallmark Unique Identification)</li>
          </ul>
          <p>
            You can verify any HUID independently using the BIS CARE app. Platinum pieces are stamped PT950 and come
            with a Platinum Guild International authenticity card.
          </p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-ivory-dark">
          <SafeImage src={images.certification.src} alt={images.certification.alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-emerald py-20 text-ivory md:py-28">
        <div className="container">
          <div className="max-w-2xl">
            <p className="label text-gold">Diamonds</p>
            <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">IGI and GIA grading</h2>
            <div className="mt-6 h-px w-12 bg-gold" />
            <p className="mt-6 leading-relaxed text-ivory/80">
              Diamonds of 0.30 carat and above are graded by the International Gemological Institute (IGI) or the
              Gemological Institute of America (GIA), two of the most respected independent laboratories in the world.
              Your certificate records the diamond’s 4Cs and a laser inscription on the girdle that matches the report.
              Smaller melee diamonds are graded in-house to a minimum of VS clarity and G–H colour.
            </p>
          </div>
          <ul className="mt-14 grid gap-px bg-gold/30 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Cut', 'How well facets return light. We accept only Excellent and Very Good cuts.'],
              ['Colour', 'From D (colourless) downward. Our standard is G or better.'],
              ['Clarity', 'The presence of natural inclusions. Our standard is VS2 or better.'],
              ['Carat', 'A measure of weight. Every certificate lists it to two decimal places.'],
            ].map(([t, d]) => (
              <li key={t} className="bg-emerald p-8">
                <h3 className="font-serif text-2xl text-gold">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">{d}</p>
              </li>
            ))}
          </ul>
          <Link href="/journal/diamond-4cs" className="btn btn-outline-light mt-12">
            Read the 4Cs guide
          </Link>
        </div>
      </section>

      <section className="section container max-w-3xl">
        <h2 className="mb-8 text-center font-serif text-4xl font-light">Questions</h2>
        <Accordion
          defaultOpen={null}
          items={[
            {
              title: 'What is a lab-grown diamond?',
              content:
                'A lab-grown diamond is chemically, physically and optically identical to a mined diamond, created in a controlled environment. Ours are IGI certified and clearly labelled as lab-grown on every invoice and certificate.',
            },
            {
              title: 'How does lifetime exchange work?',
              content:
                'Bring back any Vaelora piece and we will credit the prevailing value of the gold and certified diamonds towards a new purchase, with no deduction on diamond value. Gold is valued at the day’s rate for its purity.',
            },
            {
              title: 'Are your gemstones treated?',
              content:
                'Many coloured gemstones are routinely heated to improve colour. We disclose any treatment on the product page and on your authenticity card.',
            },
            {
              title: 'Do you source responsibly?',
              content:
                'All diamonds comply with the Kimberley Process and the System of Warranties. Our gold is sourced from refiners accredited by the London Bullion Market Association and is increasingly recycled.',
            },
          ]}
        />
      </section>
    </>
  );
}
