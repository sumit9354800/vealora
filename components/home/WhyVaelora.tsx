import { BadgeCheck, Gem, RefreshCcw, ShieldCheck } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

export const trustPoints = [
  {
    Icon: BadgeCheck,
    title: 'BIS Hallmarked',
    text: 'Every gold piece carries the BIS hallmark and a unique HUID for verified purity.',
  },
  {
    Icon: Gem,
    title: 'Certified Diamonds',
    text: 'Diamonds above 0.30 ct are independently graded by IGI or GIA.',
  },
  {
    Icon: RefreshCcw,
    title: 'Lifetime Exchange',
    text: 'Exchange any Vaelora piece at its prevailing gold and diamond value, for life.',
  },
  {
    Icon: ShieldCheck,
    title: 'Insured Shipping',
    text: 'Complimentary, fully insured delivery across India in tamper-proof packaging.',
  },
];

export default function WhyVaelora({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <section className="section border-y border-gold/40 bg-ivory-dark/50" aria-label="Why Vaelora">
      <div className="container">
        {withHeading && <SectionHeading eyebrow="The Vaelora Promise" title="Assurance in every detail" />}
        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 md:mt-16 lg:grid-cols-4">
          {trustPoints.map(({ Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.1} className="text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold">
                <Icon size={22} strokeWidth={1} className="text-gold-dark" aria-hidden />
              </span>
              <h3 className="mt-5 font-serif text-xl md:text-2xl">{title}</h3>
              <p className="mx-auto mt-2 max-w-[260px] text-xs leading-relaxed text-charcoal-soft md:text-sm">{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
