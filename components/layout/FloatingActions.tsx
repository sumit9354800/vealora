'use client';

import Link from 'next/link';
import { Video } from 'lucide-react';
import { whatsappLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/ui/Icons';

/** Floating WhatsApp button + "Book a Video Consultation" pill. */
export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 md:bottom-8 md:right-8">
      <Link
        href="/book-appointment"
        className="group hidden items-center gap-2 border border-gold bg-ivory/95 px-4 py-2.5 text-[10px] uppercase tracking-label text-charcoal shadow-sm backdrop-blur transition-colors duration-400 hover:bg-emerald hover:text-ivory md:flex"
      >
        <Video size={14} strokeWidth={1.5} className="text-gold-dark group-hover:text-gold" />
        Book a Video Consultation
      </Link>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Vaelora on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald text-ivory ring-1 ring-gold/60 transition-transform duration-400 ease-lux hover:scale-105"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
