/**
 * Site-wide configuration: brand, navigation, contact details.
 * Replace placeholder contact details before launch.
 */
import type { Category } from '@/lib/types';

export const site = {
  name: 'Vaelora',
  tagline: 'Worn with grace.',
  description:
    'Vaelora is modern Indian fine jewellery. Diamond, gold and bridal pieces, BIS hallmarked and certified, made to be worn with grace.',
  url: 'https://www.vaelora.com', // change to your production domain
  announcement: 'Complimentary insured shipping across India | BIS Hallmarked',
  whatsapp: '919999999999', // placeholder, international format without +
  phone: '+91 99999 99999',
  email: 'care@vaelora.com',
  address: {
    line1: 'Vaelora Salon, 2nd Floor',
    line2: 'Placeholder Road, Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400050',
  },
  hours: 'Monday to Saturday, 11 am – 8 pm',
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    pinterest: 'https://pinterest.com/',
    youtube: 'https://youtube.com/',
  },
};

export const whatsappLink = (message = 'Hello Vaelora, I would like some help choosing a piece.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const collectionNav: { label: string; category: Category; blurb: string }[] = [
  { label: 'Rings', category: 'rings', blurb: 'Solitaires, bands and cocktail rings' },
  { label: 'Earrings', category: 'earrings', blurb: 'Studs, drops and chandbalis' },
  { label: 'Necklaces', category: 'necklaces', blurb: 'Tennis, layered and bridal' },
  { label: 'Bangles', category: 'bangles', blurb: 'Bangles, cuffs and bracelets' },
  { label: 'Pendants', category: 'pendants', blurb: 'Solitaires and personalised' },
];

export const mainNav = [
  { label: 'Collections', href: '/collections', mega: true },
  { label: 'Bridal', href: '/bridal' },
  { label: 'Gifting', href: '/gifting' },
  { label: 'Our Story', href: '/our-story' },
];

export const footerNav = {
  Shop: [
    { label: 'All Jewellery', href: '/collections' },
    { label: 'Rings', href: '/collections/rings' },
    { label: 'Earrings', href: '/collections/earrings' },
    { label: 'Necklaces', href: '/collections/necklaces' },
    { label: 'Bridal', href: '/bridal' },
    { label: 'Gifting', href: '/gifting' },
  ],
  Services: [
    { label: 'Book a Consultation', href: '/book-appointment' },
    { label: 'Custom Design', href: '/custom-design' },
    { label: 'Certification & Quality', href: '/certification' },
    { label: 'Journal', href: '/journal' },
    { label: 'Contact', href: '/contact' },
  ],
  Care: [
    { label: 'Shipping', href: '/policies/shipping' },
    { label: 'Returns & Exchange', href: '/policies/returns' },
    { label: 'Privacy', href: '/policies/privacy' },
    { label: 'Terms', href: '/policies/terms' },
    { label: 'Wishlist', href: '/wishlist' },
  ],
};

export const testimonials = [
  {
    quote: 'The Aria ring was everything I hoped for. The consultation felt personal, and the piece arrived beautifully presented.',
    name: 'Ananya R.',
    city: 'Bengaluru',
  },
  {
    quote: 'I wear my Ira studs every single day. They are simple, perfect and feel far more expensive than they were.',
    name: 'Meera S.',
    city: 'Mumbai',
  },
  {
    quote: 'We designed my bridal set together over video. Every detail was considered. My mother cried when she saw it.',
    name: 'Kavya N.',
    city: 'Hyderabad',
  },
  {
    quote: 'Thoughtful, unhurried service and the certification was clear from the start. I knew exactly what I was buying.',
    name: 'Priya M.',
    city: 'Delhi',
  },
];
