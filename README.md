# Vaelora — Worn with grace.

A luxury fine-jewellery storefront built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Zustand** and **lucide-react**.

## Setup

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Requires Node 18.18+ (Node 20+ recommended). The build downloads Cormorant Garamond and Jost from Google Fonts via `next/font`, so it needs internet access the first time.

## Folder structure

```
app/                    Routes (App Router)
  page.tsx              Home
  collections/          All jewellery + /collections/[category]
  product/[slug]/       Product detail (JSON-LD Product schema)
  bridal/ gifting/      Edits (filtered collections)
  cart/ checkout/       Cart and checkout (mock payment)
  our-story/ custom-design/ certification/ book-appointment/ contact/
  journal/ journal/[slug]/  wishlist/  policies/[slug]/
  not-found.tsx  sitemap.ts  robots.ts  layout.tsx  globals.css
components/
  layout/               Announcement bar, header, mega-menu, mobile menu, search, cart drawer, footer, floating buttons
  home/                 Home page sections
  product/              Card, carousel, gallery, purchase panel, quick view, size guide, pincode check
  shop/                 Filters, sort, load more, page headers
  cart/ checkout/ forms/ ui/
data/
  products.json         24 products (edit or replace)
  images.ts             EVERY image URL lives here
  site.ts               Brand, nav, contact details, WhatsApp number, testimonials
  journal.ts            Journal posts
  policies.ts           Shipping / returns / privacy / terms
lib/                    Types, formatting (₹, Indian digits), product access, payments, hooks
store/                  Zustand stores: cart, wishlist (persisted to localStorage), UI
```

## Replacing images

All imagery is referenced from **`data/images.ts`**.

- **Product images:** `productImages` maps keys such as `"ring-01"` to `{ src, alt }`. Products in `products.json` list these keys in `images`. Replace the `src` values, or add new keys and reference them.
- **Editorial images:** hero, story, bridal, categories, gallery and journal covers are in the `images` object.
- **Local files:** put them in `/public/images/...` and use paths like `'/images/rings/aria-1.jpg'`.
- **Another CDN:** add its hostname to `images.remotePatterns` in `next.config.js`.

The Unsplash URLs are placeholders. If one fails to load, `<SafeImage>` shows a branded ivory panel with a "V" monogram, so the layout never breaks. Replace them with your own photography before launch.

## Editing products

Edit `data/products.json`. Fields:
`id, slug, sku, name, category (rings|earrings|necklaces|bangles|pendants), metal (18k-gold|14k-gold|platinum|rose-gold), stone (diamond|lab-grown-diamond|gemstone|none), price, compareAtPrice, weight, purity, carat, images[], description, tags[], occasion[] (everyday|bridal|gifting|festive|anniversary), isNew, isBestseller, createdAt`.

Product pages, the sitemap and the filters pick up changes automatically. Metal price differences on the product page come from `metalPriceFactor` in `lib/format.ts`; replace them with real variant pricing when you have it.

## Changing brand colours and fonts

- Colours are defined in `app/globals.css` (`:root`) as RGB triplets, e.g. `--emerald: 15 46 42;`. Change them there and Tailwind classes such as `bg-emerald` and `text-gold` update everywhere.
- `--gold-dark` is a deeper gold used for small text on ivory, to keep WCAG AA contrast.
- Fonts are set in `app/layout.tsx` (`next/font/google`).
- Brand name, announcement text, contact details and the WhatsApp number are in `data/site.ts`.

## Connecting a real backend

All product reads go through **`lib/products.ts`**. To move to Shopify, Medusa or a database, re-implement those functions (make them `async` and `await` them in the server pages). Components only consume the `Product` type in `lib/types.ts`.

- **Shopify:** use the Storefront API (`products(first: 50)`) and map variants and images to `Product`.
- **Medusa:** call `/store/products` and map the same way.
- **Cart:** the Zustand cart (`store/cart.ts`) is client-side. For a hosted cart, keep the same store API and sync with Shopify Cart or Medusa carts.

## Connecting a payment gateway (Razorpay)

Checkout calls only `processPayment()` in **`lib/payments.ts`**, which currently uses a mock provider. To go live:

1. `npm install razorpay` and add `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `NEXT_PUBLIC_RAZORPAY_KEY_ID` to `.env.local`.
2. Create `app/api/razorpay/order/route.ts`. It should create an order server-side with `new Razorpay({ key_id, key_secret }).orders.create({ amount, currency: 'INR', receipt })`.
3. Load `https://checkout.razorpay.com/v1/checkout.js` on the checkout page (e.g. with `next/script`).
4. Uncomment `razorpayProvider` in `lib/payments.ts` and set `const provider = razorpayProvider`.
5. Add `app/api/razorpay/verify/route.ts` to verify `razorpay_signature` (HMAC SHA256 of `order_id|payment_id`) before marking the order paid, and save the order.

Stripe and Cashfree follow the same pattern, with a different provider object.

## Forms

The newsletter, custom design, appointment and contact forms validate on the client and simulate a submission (`components/forms/MockForm.tsx`, `NewsletterForm.tsx`). Replace the mock delay with a `fetch` to an API route, Formspree, your CRM or the WhatsApp Business API.

## Before launch

- Replace the placeholder phone and WhatsApp number, address, social links and `site.url` in `data/site.ts`.
- Have policy text in `data/policies.ts` reviewed by your legal advisor.
- Replace placeholder photography.
- Embed a real Google Map on `/contact`.
