import NewsletterForm from '@/components/forms/NewsletterForm';
import Reveal from '@/components/ui/Reveal';

export default function NewsletterSection() {
  return (
    <section className="border-t border-gold/40 bg-ivory-dark/50" aria-labelledby="newsletter-heading">
      <Reveal className="container flex flex-col items-center py-16 text-center md:py-24">
        <p className="eyebrow">The Vaelora Letter</p>
        <h2 id="newsletter-heading" className="mt-4 max-w-xl font-serif text-4xl font-light leading-tight md:text-5xl">
          First to see what we make next
        </h2>
        <p className="mt-4 max-w-md text-sm text-charcoal-soft">
          New collections, private previews and quiet notes on jewellery care. No more than twice a month.
        </p>
        <div className="mt-8 w-full max-w-md">
          <NewsletterForm id="home-newsletter" />
        </div>
      </Reveal>
    </section>
  );
}
