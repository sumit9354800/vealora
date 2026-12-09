/**
 * Journal posts. Body is simple structured blocks so it can later be
 * replaced by a CMS (Sanity, Contentful, Shopify blog) without UI changes.
 */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readTime: string;
  body: Block[];
}

export const posts: Post[] = [
  {
    slug: 'ring-size-guide',
    title: 'How to find your ring size at home',
    excerpt: 'Three reliable ways to measure, a chart of Indian sizes, and what to do if you are between two.',
    category: 'Guides',
    date: '2026-11-18',
    readTime: '4 min read',
    body: [
      { type: 'p', text: 'A ring that fits well should slide over the knuckle with a little resistance and sit comfortably without spinning. Here is how to find that fit without leaving home.' },
      { type: 'h2', text: '1. Measure a ring you already own' },
      { type: 'p', text: 'Choose a ring that fits the intended finger. Place it on a ruler and measure the inside diameter in millimetres, edge to edge. Compare it with the chart below.' },
      { type: 'h2', text: '2. Use a strip of paper' },
      { type: 'p', text: 'Wrap a thin strip of paper around the base of your finger, mark where it overlaps, then measure the length in millimetres. This is your circumference.' },
      { type: 'h2', text: '3. Ask for a complimentary ring sizer' },
      { type: 'p', text: 'Add a note at checkout or message us on WhatsApp and we will send a reusable sizer before you order.' },
      { type: 'table', head: ['Indian size', 'Diameter (mm)', 'Circumference (mm)'], rows: [['8', '15.3', '48.0'], ['10', '15.9', '50.0'], ['12', '16.5', '51.9'], ['14', '17.2', '54.0'], ['16', '17.8', '55.9'], ['18', '18.5', '58.1']] },
      { type: 'h2', text: 'Between two sizes?' },
      { type: 'ul', items: ['Choose the larger size for wide bands over 4 mm.', 'Measure at the end of the day, when fingers are slightly larger.', 'Remember that your first resizing with Vaelora is complimentary.'] },
    ],
  },
  {
    slug: 'diamond-4cs',
    title: 'The diamond 4Cs, simply explained',
    excerpt: 'Cut, colour, clarity and carat — what each means, and where to spend for the most beautiful stone.',
    category: 'Diamonds',
    date: '2026-10-29',
    readTime: '6 min read',
    body: [
      { type: 'p', text: 'Every certified diamond is described by four characteristics. Understanding them helps you choose a stone that looks beautiful, not just one that reads well on paper.' },
      { type: 'h2', text: 'Cut' },
      { type: 'p', text: 'Cut is the most important of the four. It describes how precisely the facets are angled to return light. A well-cut diamond appears brighter and often larger than a poorly cut stone of the same weight. We recommend Excellent or Very Good.' },
      { type: 'h2', text: 'Colour' },
      { type: 'p', text: 'Graded from D (colourless) to Z (light yellow). In yellow or rose gold, a G–H stone appears perfectly white. In platinum, you may prefer E–F.' },
      { type: 'h2', text: 'Clarity' },
      { type: 'p', text: 'Clarity measures natural inclusions. VS1 and VS2 diamonds are “eye-clean”, meaning inclusions cannot be seen without magnification, and offer excellent value.' },
      { type: 'h2', text: 'Carat' },
      { type: 'p', text: 'Carat is weight, not size. Prices rise sharply at “magic” weights such as 0.50 and 1.00 ct. A 0.90 ct stone can look almost identical to a 1.00 ct, at a meaningfully lower price.' },
      { type: 'h2', text: 'Our advice' },
      { type: 'ul', items: ['Prioritise cut above all.', 'Choose G–H colour and VS clarity for the best balance.', 'Always insist on an IGI or GIA certificate.'] },
    ],
  },
  {
    slug: 'jewellery-care',
    title: 'Caring for fine jewellery',
    excerpt: 'Simple habits that keep gold bright and diamonds brilliant for decades.',
    category: 'Care',
    date: '2026-09-12',
    readTime: '3 min read',
    body: [
      { type: 'p', text: 'Fine jewellery is made to last generations. A few quiet habits keep it looking as it did on the first day.' },
      { type: 'h2', text: 'Last on, first off' },
      { type: 'p', text: 'Put jewellery on after perfume, lotion and hairspray, and remove it before exercise, swimming or cleaning. Chemicals dull gold and leave a film on diamonds.' },
      { type: 'h2', text: 'Gentle cleaning' },
      { type: 'ul', items: ['Soak in warm water with a drop of mild soap for 10 minutes.', 'Brush gently with a soft toothbrush, especially behind stones.', 'Rinse and dry with a lint-free cloth.', 'Avoid ultrasonic cleaners for gemstones and pearls.'] },
      { type: 'h2', text: 'Store with care' },
      { type: 'p', text: 'Keep each piece in its own pouch or compartment. Diamonds can scratch gold and other stones. Fasten chains to prevent tangling.' },
      { type: 'h2', text: 'Annual check' },
      { type: 'p', text: 'Bring your Vaelora pieces to us once a year for complimentary cleaning, polishing and a prong check.' },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
