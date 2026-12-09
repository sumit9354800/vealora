import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import MockForm from '@/components/forms/MockForm';
import { site, whatsappLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/ui/Icons';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Vaelora client care by phone, WhatsApp or email, or visit our Mumbai salon.',
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Contact | Vaelora', url: '/contact' },
};

export default function ContactPage() {
  const a = site.address;
  return (
    <>
      <PageHeader
        crumb="Contact"
        eyebrow="Client Care"
        title="We are here."
        intro="For orders, sizing, care or simply a conversation about jewellery, our team responds within one working day."
      />

      <section className="container grid gap-14 pb-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="space-y-8">
          <ul className="space-y-6 text-sm">
            <li className="flex gap-4">
              <MapPin size={20} strokeWidth={1} className="shrink-0 text-gold-dark" aria-hidden />
              <address className="not-italic text-charcoal-soft">
                <span className="block font-serif text-xl text-charcoal">Vaelora Salon</span>
                {a.line1}, {a.line2}
                <br />
                {a.city}, {a.state} {a.pincode}
              </address>
            </li>
            <li className="flex gap-4">
              <Clock size={20} strokeWidth={1} className="shrink-0 text-gold-dark" aria-hidden />
              <span className="text-charcoal-soft">{site.hours}</span>
            </li>
            <li className="flex gap-4">
              <Phone size={20} strokeWidth={1} className="shrink-0 text-gold-dark" aria-hidden />
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="link-underline">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-4">
              <Mail size={20} strokeWidth={1} className="shrink-0 text-gold-dark" aria-hidden />
              <a href={`mailto:${site.email}`} className="link-underline">
                {site.email}
              </a>
            </li>
          </ul>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <div>
          <h2 className="mb-8 font-serif text-3xl md:text-4xl">Send a message</h2>
          <MockForm
            submitLabel="Send Message"
            successTitle="Thank you for writing"
            successText="Your message has reached our client care team. We will reply within one working day."
            fields={[
              { kind: 'text', name: 'name', label: 'Full name', required: true },
              { kind: 'tel', name: 'phone', label: 'Mobile number', placeholder: '+91' },
              { kind: 'email', name: 'email', label: 'Email', required: true, full: true },
              {
                kind: 'select',
                name: 'topic',
                label: 'Topic',
                required: true,
                full: true,
                options: ['An existing order', 'Product enquiry', 'Sizing & resizing', 'Exchange or return', 'Press & partnerships', 'Other'],
              },
              { kind: 'textarea', name: 'message', label: 'Message', required: true },
            ]}
          />
        </div>
      </section>

      {/* Map placeholder — replace with a Google Maps embed iframe */}
      <section className="container pb-24" aria-label="Map">
        <div className="relative flex aspect-[16/7] min-h-[260px] items-center justify-center overflow-hidden border border-gold/40 bg-ivory-dark">
          <svg className="absolute inset-0 h-full w-full text-gold/30" aria-hidden>
            <defs>
              <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M48 0H0v48" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          <div className="relative text-center">
            <MapPin size={28} strokeWidth={1} className="mx-auto text-gold-dark" aria-hidden />
            <p className="mt-3 font-serif text-2xl">Vaelora Salon, {a.city}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a.line2}, ${a.city}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="label link-underline mt-3 inline-block text-gold-dark"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
