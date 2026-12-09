/**
 * Policy content. Placeholder text written to be sensible defaults for an
 * Indian D2C jewellery brand — have it reviewed by your legal advisor.
 */
import type { Block } from './journal';

export interface Policy {
  slug: string;
  title: string;
  updated: string;
  body: Block[];
}

export const policies: Policy[] = [
  {
    slug: 'shipping',
    title: 'Shipping Policy',
    updated: '2026-12-01',
    body: [
      { type: 'p', text: 'Every Vaelora order ships complimentary, fully insured and in tamper-evident packaging to serviceable pincodes across India.' },
      { type: 'h2', text: 'Delivery timelines' },
      { type: 'ul', items: ['Ready-to-ship pieces: 4 to 7 working days.', 'Express (metro cities): 1 to 3 working days, ₹750.', 'Made-to-order and resized pieces: 15 to 21 working days.', 'Custom designs: timelines are confirmed at design approval.'] },
      { type: 'h2', text: 'Receiving your order' },
      { type: 'p', text: 'For your security, deliveries require an OTP and a valid photo ID. Please do not accept a package that appears tampered with; contact us immediately instead.' },
      { type: 'h2', text: 'International shipping' },
      { type: 'p', text: 'We currently ship within India only. For international enquiries please write to our client care team.' },
    ],
  },
  {
    slug: 'returns',
    title: 'Returns & Exchange',
    updated: '2026-12-01',
    body: [
      { type: 'p', text: 'We want you to love your piece. If it is not right, we will make it right.' },
      { type: 'h2', text: '15-day returns' },
      { type: 'p', text: 'Ready-to-ship pieces may be returned within 15 days of delivery for a full refund, provided they are unworn, in original condition and accompanied by all certificates, tags and packaging.' },
      { type: 'h2', text: '30-day exchange' },
      { type: 'p', text: 'Exchange for a different size or style within 30 days. The first resizing of any ring is complimentary.' },
      { type: 'h2', text: 'Lifetime exchange' },
      { type: 'p', text: 'Any Vaelora piece can be exchanged at any time at the prevailing value of its gold and certified diamonds, towards a new purchase.' },
      { type: 'h2', text: 'Exclusions' },
      { type: 'ul', items: ['Engraved and personalised pieces.', 'Custom-designed and made-to-order pieces (eligible for lifetime exchange).', 'Pieces showing signs of wear or damage.'] },
      { type: 'p', text: 'Refunds are processed to the original payment method within 7 to 10 working days of the piece passing inspection. COD refunds are made by bank transfer.' },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    updated: '2026-12-01',
    body: [
      { type: 'p', text: 'Vaelora respects your privacy. This policy explains what we collect, why, and the choices you have, in line with the Digital Personal Data Protection Act, 2023.' },
      { type: 'h2', text: 'What we collect' },
      { type: 'ul', items: ['Contact and delivery details you provide at checkout or in forms.', 'Order history and preferences, such as ring size.', 'Basic analytics on how our website is used.'] },
      { type: 'h2', text: 'How we use it' },
      { type: 'p', text: 'To process and deliver orders, provide client care, and — only with your consent — send occasional updates. We never sell your data.' },
      { type: 'h2', text: 'Payments' },
      { type: 'p', text: 'Payments are processed by PCI-DSS compliant partners. Vaelora does not store card details.' },
      { type: 'h2', text: 'Your rights' },
      { type: 'p', text: 'You may request access, correction or deletion of your personal data at any time by writing to care@vaelora.com.' },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Service',
    updated: '2026-12-01',
    body: [
      { type: 'p', text: 'By using this website and placing an order you agree to these terms.' },
      { type: 'h2', text: 'Pricing' },
      { type: 'p', text: 'Prices are in Indian Rupees and include GST. Because gold and diamond prices move, prices may be revised without notice; the price at the time of order confirmation applies.' },
      { type: 'h2', text: 'Product representation' },
      { type: 'p', text: 'Each piece is handmade and may vary slightly in weight and appearance from images. Stated weights are approximate and confirmed on your invoice.' },
      { type: 'h2', text: 'Orders' },
      { type: 'p', text: 'We reserve the right to cancel an order in case of pricing errors, stock unavailability or suspected fraud, with a full refund.' },
      { type: 'h2', text: 'Governing law' },
      { type: 'p', text: 'These terms are governed by the laws of India, with exclusive jurisdiction of the courts of Mumbai.' },
    ],
  },
];

export const getPolicy = (slug: string) => policies.find((p) => p.slug === slug);
