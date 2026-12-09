import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { footerNav, site } from '@/data/site';
import NewsletterForm from '@/components/forms/NewsletterForm';
import { FacebookIcon, InstagramIcon, PaymentBadges, PinterestIcon, YoutubeIcon } from '@/components/ui/Icons';

export default function Footer() {
  const socials = [
    { label: 'Instagram', href: site.social.instagram, Icon: InstagramIcon },
    { label: 'Facebook', href: site.social.facebook, Icon: FacebookIcon },
    { label: 'Pinterest', href: site.social.pinterest, Icon: PinterestIcon },
    { label: 'YouTube', href: site.social.youtube, Icon: YoutubeIcon },
  ];

  return (
    <footer className="bg-emerald text-ivory">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="lg:col-span-4">
            <p className="font-serif text-3xl tracking-[0.35em]">VAELORA</p>
            <p className="mt-2 font-serif text-lg italic text-gold">{site.tagline}</p>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-ivory/75">
              Private previews, new collections and notes on caring for fine jewellery. Sent rarely.
            </p>
            <div className="mt-5 max-w-sm">
              <NewsletterForm light id="footer-newsletter" />
            </div>
            <ul className="mt-8 flex gap-4" aria-label="Social media">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="block text-ivory/80 transition-colors duration-400 hover:text-gold"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
            {Object.entries(footerNav).map(([heading, links]) => (
              <div key={heading}>
                <h3 className="label mb-5 font-sans text-gold">{heading}</h3>
                <ul className="space-y-3 text-sm">
                  {links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="link-underline text-ivory/80 hover:text-ivory">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="label mb-5 font-sans text-gold">Visit &amp; Contact</h3>
            <address className="space-y-4 text-sm not-italic text-ivory/80">
              <p className="flex gap-3">
                <MapPin size={16} strokeWidth={1.25} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city} {site.address.pincode}
                </span>
              </p>
              <p className="flex gap-3">
                <Phone size={16} strokeWidth={1.25} className="mt-0.5 shrink-0 text-gold" />
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-ivory">
                  {site.phone}
                </a>
              </p>
              <p className="flex gap-3">
                <Mail size={16} strokeWidth={1.25} className="mt-0.5 shrink-0 text-gold" />
                <a href={`mailto:${site.email}`} className="hover:text-ivory">
                  {site.email}
                </a>
              </p>
              <p className="text-xs text-ivory/60">{site.hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-14 h-px bg-gold/40" />

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <PaymentBadges className="flex flex-wrap gap-2" />
          <p className="text-[11px] uppercase tracking-label text-ivory/70">
            BIS Hallmarked · IGI &amp; GIA Certified · Lifetime Exchange
          </p>
        </div>
        <p className="mt-8 text-xs text-ivory/60">
          © {new Date().getFullYear()} Vaelora Fine Jewellery. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
