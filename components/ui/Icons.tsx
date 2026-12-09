/**
 * Brand and payment marks drawn as simple inline SVGs, so there is no
 * dependency on third-party icon fonts. All are decorative (aria-hidden)
 * and labelled by their parent link/list item.
 */
type P = { className?: string };

export const InstagramIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
);
export const FacebookIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden>
    <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
  </svg>
);
export const PinterestIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="M10.5 20l1.8-7.5M9.5 12.5c-.6-2.6 1-5 3.6-5 2.2 0 3.4 1.5 3.4 3.4 0 2.4-1.2 4.4-3 4.4-1 0-1.6-.8-1.4-1.8" />
  </svg>
);
export const YoutubeIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden>
    <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
    <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
  </svg>
);
export const WhatsAppIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z" />
  </svg>
);

/** Text-based payment badges, styled to sit quietly in the dark footer. */
export function PaymentBadges({ className }: P) {
  const methods = ['UPI', 'Visa', 'Mastercard', 'RuPay', 'Amex', 'Net Banking', 'COD'];
  return (
    <ul className={className} aria-label="Accepted payment methods">
      {methods.map((m) => (
        <li
          key={m}
          className="rounded-sm border border-gold/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] text-ivory/80"
        >
          {m}
        </li>
      ))}
    </ul>
  );
}
