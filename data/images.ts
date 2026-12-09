/**
 * ------------------------------------------------------------------
 * ARDHVI — CENTRAL IMAGE LIBRARY
 * ------------------------------------------------------------------
 * Every image on the site is referenced from this file.
 * To use your own photography:
 *   1. Drop files into /public/images/... and use paths like '/images/rings/aria-1.jpg'
 *      OR use your CDN URL (add its hostname to next.config.js → images.remotePatterns).
 *   2. Replace the `src` value below. Keys stay the same, so nothing else changes.
 *
 * Products in /data/products.json reference images by KEY (e.g. "ring-01"),
 * which are resolved through `productImages` below.
 *
 * Placeholder photography is from Unsplash (royalty-free). If any URL ever
 * stops resolving, the <SafeImage> component shows a branded fallback panel.
 */

export type ImageAsset = { src: string; alt: string };

/** Builds an Unsplash URL with sensible crop + quality defaults. */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ---------------------------- Product imagery ---------------------------- */
export const productImages: Record<string, ImageAsset> = {
  // Rings
  'ring-01': { src: u('photo-1605100804763-247f67b3557e', 1200), alt: 'Diamond solitaire ring in yellow gold on a soft neutral background' },
  'ring-02': { src: u('photo-1515562141207-7a88fb7ce338', 1200), alt: 'Close-up of a brilliant-cut diamond ring catching the light' },
  'ring-03': { src: u('photo-1602173574767-37ac01994b2a', 1200), alt: 'Slim gold band ring with pavé diamonds' },
  'ring-04': { src: u('photo-1603561596112-0a132b757442', 1200), alt: 'Gold ring resting on ivory silk' },
  'ring-05': { src: u('photo-1543294001-f7cd5d7fb516', 1200), alt: 'Platinum diamond engagement ring photographed from above' },
  'ring-06': { src: u('photo-1589674781759-c21c37956a44', 1200), alt: 'Stacked fine gold rings on a hand' },

  // Earrings
  'earring-01': { src: u('photo-1535632066927-ab7c9ab60908', 1200), alt: 'Pair of gold drop earrings on a cream surface' },
  'earring-02': { src: u('photo-1617038220319-276d3cfab638', 1200), alt: 'Diamond stud earrings in a gift box' },
  'earring-03': { src: u('photo-1630019852942-f89202989a59', 1200), alt: 'Pearl and gold earrings in soft daylight' },
  'earring-04': { src: u('photo-1590548784585-643d2b9f2925', 1200), alt: 'Woman wearing elegant gold hoop earrings' },
  'earring-05': { src: u('photo-1588444837495-c6cfeb53f32d', 1200), alt: 'Gemstone earrings displayed on a velvet stand' },

  // Necklaces
  'necklace-01': { src: u('photo-1599643478518-a784e5dc4c8f', 1200), alt: 'Fine gold chain necklace with a diamond centrepiece' },
  'necklace-02': { src: u('photo-1573408301185-9146fe634ad0', 1200), alt: 'Layered gold necklaces on a model' },
  'necklace-03': { src: u('photo-1611591437281-460bfbe1220a', 1200), alt: 'Diamond tennis necklace on a dark background' },
  'necklace-04': { src: u('photo-1596944924616-7b38e7cfac36', 1200), alt: 'Statement gold necklace in close-up' },
  'necklace-05': { src: u('photo-1601121141461-9d6647bca1ed', 1200), alt: 'Delicate necklace draped over a linen cloth' },

  // Bangles & bracelets
  'bangle-01': { src: u('photo-1611085583191-a3b181a88401', 1200), alt: 'Gold bangle with fine diamond detailing' },
  'bangle-02': { src: u('photo-1611652022419-a9419f74343d', 1200), alt: 'Pair of slim gold bangles on a wrist' },
  'bangle-03': { src: u('photo-1573408301185-9146fe634ad0', 1200), alt: 'Gold cuff bracelet in warm light' },
  'bangle-04': { src: u('photo-1620656798579-1984d9e87df7', 1200), alt: 'Diamond bracelet resting on stone' },

  // Pendants
  'pendant-01': { src: u('photo-1600721391776-b5cd0e0048f9', 1200), alt: 'Solitaire diamond pendant on a fine gold chain' },
  'pendant-02': { src: u('photo-1599459183200-59c7687a0275', 1200), alt: 'Gold pendant with a teardrop gemstone' },
  'pendant-03': { src: u('photo-1603561591411-07134e71a2a9', 1200), alt: 'Minimal gold pendant worn at the collarbone' },
  'pendant-04': { src: u('photo-1506630448388-4e683c67ddb0', 1200), alt: 'Assorted fine jewellery pieces arranged on a tray' },
};

/** Branded fallback image shown when a product has no imagery. */
export const fallbackImage: ImageAsset = {
  src: '',
  alt: 'Ardhvi jewellery',
};

/* --------------------------- Editorial imagery --------------------------- */
export const images = {
  hero: {
    src: u('photo-1515562141207-7a88fb7ce338', 2400),
    alt: 'Editorial close-up of a diamond ring glowing in warm light',
  },
  heroMobile: {
    src: u('photo-1599643478518-a784e5dc4c8f', 1200),
    alt: 'Fine gold necklace with a diamond, photographed in soft light',
  },
  story: {
    src: u('photo-1617038220319-276d3cfab638', 1600),
    alt: 'A craftsperson’s hands finishing a piece of fine jewellery',
  },
  storySecondary: {
    src: u('photo-1611591437281-460bfbe1220a', 1600),
    alt: 'Diamonds laid out on a jeweller’s bench',
  },
  bridal: {
    src: u('photo-1583391733956-3750e0ff4e8b', 2000),
    alt: 'Indian bride wearing layered gold and diamond jewellery',
  },
  gifting: {
    src: u('photo-1630019852942-f89202989a59', 1600),
    alt: 'Jewellery presented in an elegant gift box',
  },
  consultation: {
    src: u('photo-1590548784585-643d2b9f2925', 1600),
    alt: 'Woman wearing gold earrings, smiling softly',
  },
  custom: {
    src: u('photo-1603561596112-0a132b757442', 1600),
    alt: 'Sketches and a gold ring on a design table',
  },
  certification: {
    src: u('photo-1605100804763-247f67b3557e', 1600),
    alt: 'A certified diamond ring under close inspection',
  },
  notFound: {
    src: u('photo-1602173574767-37ac01994b2a', 1600),
    alt: 'A single gold ring resting quietly on linen',
  },

  /* Category tiles (home + mega-menu previews) */
  categories: {
    rings: { src: u('photo-1605100804763-247f67b3557e', 1000), alt: 'Diamond rings' },
    earrings: { src: u('photo-1535632066927-ab7c9ab60908', 1000), alt: 'Gold earrings' },
    necklaces: { src: u('photo-1599643478518-a784e5dc4c8f', 1000), alt: 'Fine necklaces' },
    bangles: { src: u('photo-1611085583191-a3b181a88401', 1000), alt: 'Gold bangles' },
    pendants: { src: u('photo-1600721391776-b5cd0e0048f9', 1000), alt: 'Diamond pendants' },
  } as Record<string, ImageAsset>,

  /* Instagram-style gallery on the home page */
  gallery: [
    { src: u('photo-1573408301185-9146fe634ad0', 800), alt: 'Layered necklaces styled with an ivory blouse' },
    { src: u('photo-1589674781759-c21c37956a44', 800), alt: 'Stacked rings on a hand' },
    { src: u('photo-1590548784585-643d2b9f2925', 800), alt: 'Gold earrings worn with hair pulled back' },
    { src: u('photo-1611652022419-a9419f74343d', 800), alt: 'Slim bangles on a wrist' },
    { src: u('photo-1596944924616-7b38e7cfac36', 800), alt: 'Statement necklace close-up' },
    { src: u('photo-1543294001-f7cd5d7fb516', 800), alt: 'Engagement ring from above' },
  ] as ImageAsset[],

  /* Journal covers */
  journal: {
    'ring-size-guide': { src: u('photo-1589674781759-c21c37956a44', 1600), alt: 'Rings of different sizes on a hand' },
    'diamond-4cs': { src: u('photo-1515562141207-7a88fb7ce338', 1600), alt: 'Close-up of a brilliant diamond' },
    'jewellery-care': { src: u('photo-1601121141461-9d6647bca1ed', 1600), alt: 'Necklace resting on soft linen' },
  } as Record<string, ImageAsset>,
};



// VAELORA = Ardhvi , Ardhvi

