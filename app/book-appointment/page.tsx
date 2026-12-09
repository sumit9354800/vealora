import type { Metadata } from 'next';
import { MapPin, Video } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import SafeImage from '@/components/ui/SafeImage';
import MockForm from '@/components/forms/MockForm';
import { images } from '@/data/images';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Book a Consultation',
  description: 'Book a private video consultation or an in-salon appointment with a Vaelora jewellery consultant.',
  alternates: { canonical: '/book-appointment' },
  openGraph: { title: 'Book a Consultation | Vaelora', url: '/book-appointment' },
};

export default function BookAppointmentPage() {
  return (
    <>
      <PageHeader
        crumb="Book a Consultation"
        eyebrow="Private Appointments"
        title="Time, set aside for you."
        intro="Meet a Vaelora consultant over video from anywhere in India, or visit our Mumbai salon. Complimentary, unhurried and without obligation."
      />

      <section className="container grid gap-12 pb-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden bg-ivory-dark lg:aspect-[4/5]">
            <SafeImage src={images.consultation.src} alt={images.consultation.alt} fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
          </div>
          <ul className="mt-8 space-y-6">
            <li className="flex gap-4">
              <Video size={22} strokeWidth={1} className="shrink-0 text-gold-dark" aria-hidden />
              <div>
                <h2 className="font-serif text-xl">Video consultation</h2>
                <p className="mt-1 text-sm text-charcoal-soft">
                  30 minutes on Google Meet or WhatsApp video. We show pieces under natural light and on the hand.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <MapPin size={22} strokeWidth={1} className="shrink-0 text-gold-dark" aria-hidden />
              <div>
                <h2 className="font-serif text-xl">Salon visit</h2>
                <p className="mt-1 text-sm text-charcoal-soft">
                  {site.address.line1}, {site.address.line2}, {site.address.city}. {site.hours}.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-3xl md:text-4xl">Request an appointment</h2>
          <p className="mb-8 mt-3 text-sm text-charcoal-soft">Choose a preferred time. We will confirm by WhatsApp.</p>
          <MockForm
            submitLabel="Request Appointment"
            successTitle="Your appointment is requested"
            successText="We will confirm your slot by WhatsApp shortly. We look forward to meeting you."
            fields={[
              { kind: 'text', name: 'name', label: 'Full name', required: true },
              { kind: 'tel', name: 'phone', label: 'Mobile (WhatsApp)', required: true, placeholder: '+91' },
              { kind: 'email', name: 'email', label: 'Email', full: true },
              {
                kind: 'select',
                name: 'type',
                label: 'Consultation type',
                required: true,
                options: ['Video consultation', 'Salon visit (Mumbai)'],
              },
              {
                kind: 'select',
                name: 'interest',
                label: 'Interested in',
                required: true,
                options: ['Engagement ring', 'Bridal jewellery', 'Everyday diamonds', 'Gifting', 'Custom design', 'Other'],
              },
              { kind: 'date', name: 'date', label: 'Preferred date', required: true },
              {
                kind: 'select',
                name: 'time',
                label: 'Preferred time',
                required: true,
                options: ['11:00 am', '12:30 pm', '2:00 pm', '3:30 pm', '5:00 pm', '6:30 pm'],
              },
              { kind: 'textarea', name: 'notes', label: 'Anything we should know?', placeholder: 'Ring size, preferences, budget…' },
            ]}
          />
        </div>
      </section>
    </>
  );
}
