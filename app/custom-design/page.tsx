import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import SafeImage from '@/components/ui/SafeImage';
import MockForm from '@/components/forms/MockForm';
import { images } from '@/data/images';

export const metadata: Metadata = {
  title: 'Custom Design',
  description: 'Design a bespoke Vaelora piece with our atelier: engagement rings, bridal sets and heirloom redesigns.',
  alternates: { canonical: '/custom-design' },
  openGraph: { title: 'Custom Design | Vaelora', url: '/custom-design' },
};

const steps = [
  { title: 'Conversation', text: 'Share your idea, occasion and budget. We listen first.' },
  { title: 'Sketch & render', text: 'Our designers send hand sketches and a 3D render within 5 days.' },
  { title: 'Approve', text: 'Choose your stones from certified options and approve the final design.' },
  { title: 'Crafted', text: 'Your piece is handmade in 3 to 4 weeks, hallmarked and delivered insured.' },
];

export default function CustomDesignPage() {
  return (
    <>
      <PageHeader
        crumb="Custom Design"
        eyebrow="Bespoke"
        title="Designed for you, alone."
        intro="From an engagement ring to a reimagined family heirloom, our atelier will shape a piece around your story."
      />

      <section className="container pb-16">
        <ol className="grid gap-px bg-gold/40 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-ivory p-6 md:p-8">
              <span className="font-serif text-lg text-gold-dark">0{i + 1}</span>
              <h2 className="mt-3 font-serif text-2xl">{s.title}</h2>
              <p className="mt-2 text-sm text-charcoal-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container grid gap-12 pb-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="relative hidden aspect-[4/5] overflow-hidden bg-ivory-dark lg:block">
          <SafeImage src={images.custom.src} alt={images.custom.alt} fill sizes="40vw" className="object-cover" />
        </div>
        <div>
          <h2 className="font-serif text-3xl md:text-4xl">Begin your design</h2>
          <p className="mb-8 mt-3 text-sm text-charcoal-soft">
            Tell us a little about what you have in mind. A design consultant will be in touch within one working day.
          </p>
          <MockForm
            submitLabel="Submit Design Request"
            successTitle="Your request has been received"
            successText="A Vaelora design consultant will call you within one working day to begin the conversation."
            fields={[
              { kind: 'text', name: 'name', label: 'Full name', required: true },
              { kind: 'tel', name: 'phone', label: 'Mobile number', required: true, placeholder: '+91' },
              { kind: 'email', name: 'email', label: 'Email', full: true },
              {
                kind: 'select',
                name: 'occasion',
                label: 'Occasion',
                required: true,
                options: ['Engagement', 'Wedding', 'Anniversary', 'Birthday', 'Heirloom redesign', 'Just because'],
              },
              {
                kind: 'select',
                name: 'budget',
                label: 'Budget',
                required: true,
                options: ['₹25,000 – ₹50,000', '₹50,000 – ₹1,00,000', '₹1,00,000 – ₹2,50,000', '₹2,50,000 – ₹5,00,000', 'Above ₹5,00,000'],
              },
              {
                kind: 'textarea',
                name: 'description',
                label: 'Describe your piece',
                required: true,
                placeholder: 'Type of jewellery, metal, stones, style references, timelines…',
              },
              { kind: 'file', name: 'references', label: 'Reference images', accept: 'image/*', multiple: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
