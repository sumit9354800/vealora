import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Award, Gem, RefreshCcw, ShieldCheck } from 'lucide-react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import Accordion from '@/components/ui/Accordion';
import SectionHeading from '@/components/ui/SectionHeading';
import ProductGallery from '@/components/product/ProductGallery';
import ProductPurchase from '@/components/product/ProductPurchase';
import ProductCarousel from '@/components/product/ProductCarousel';
import PincodeCheck from '@/components/product/PincodeCheck';
import { getAllProducts, getProductBySlug, getRelatedProducts } from '@/lib/products';
import { categoryLabels, metalLabels, stoneLabels } from '@/lib/format';
import { site } from '@/data/site';

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Not found' };
  return {
    title: `${product.name} — ${metalLabels[product.metal]}`,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} | Vaelora`,
      description: product.description,
      url: `/product/${product.slug}`,
      images: [{ url: product.images[0].src, alt: product.images[0].alt }],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 8);
  const hasDiamond = product.stone === 'diamond' || product.stone === 'lab-grown-diamond';

  const details: [string, string][] = [
    ['Metal', metalLabels[product.metal]],
    ['Purity', product.purity],
    ['Approx. weight', product.weight],
    ['Stone', stoneLabels[product.stone]],
    ['Carat', product.carat],
    ['SKU', product.sku],
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.description,
    image: product.images.map((i) => i.src),
    category: categoryLabels[product.category],
    material: metalLabels[product.metal],
    brand: { '@type': 'Brand', name: site.name },
    offers: {
      '@type': 'Offer',
      url: `${site.url}/product/${product.slug}`,
      priceCurrency: 'INR',
      price: product.price,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: site.name },
    },
  };

  return (
    <>
      <div className="container pb-16 pt-8 md:pb-24 md:pt-10">
        <Breadcrumbs
          items={[
            { label: 'Collections', href: '/collections' },
            { label: categoryLabels[product.category], href: `/collections/${product.category}` },
            { label: product.name },
          ]}
        />

        <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          <ProductGallery images={product.images} name={product.name} />

          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">{categoryLabels[product.category]}</p>
            <h1 className="mt-3 font-serif text-4xl font-light leading-tight md:text-5xl">{product.name}</h1>
            <p className="mt-2 text-xs uppercase tracking-[0.15em] text-charcoal-soft">SKU {product.sku}</p>
            <p className="mt-6 leading-relaxed text-charcoal-soft">{product.description}</p>
            <div className="my-8 h-px bg-gold/40" />

            <ProductPurchase product={product} />

            <div className="mt-8">
              <PincodeCheck />
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-4 text-xs text-charcoal-soft">
              {[
                { Icon: Award, t: 'BIS Hallmarked' },
                { Icon: Gem, t: hasDiamond ? 'IGI / GIA Certified' : 'Conflict-free sourcing' },
                { Icon: RefreshCcw, t: 'Lifetime Exchange' },
                { Icon: ShieldCheck, t: 'Insured Shipping' },
              ].map(({ Icon, t }) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon size={16} strokeWidth={1.25} className="text-gold-dark" aria-hidden /> {t}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Accordion
                defaultOpen={0}
                items={[
                  {
                    title: 'Details',
                    content: (
                      <dl className="grid grid-cols-2 gap-y-3">
                        {details.map(([k, v]) => (
                          <div key={k} className="contents">
                            <dt className="text-charcoal-soft">{k}</dt>
                            <dd className="text-charcoal">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    ),
                  },
                  {
                    title: 'Certification',
                    content: (
                      <p>
                        All gold is BIS hallmarked with a six-digit HUID you can verify on the BIS CARE app.{' '}
                        {hasDiamond
                          ? `${product.stone === 'lab-grown-diamond' ? 'Lab-grown diamonds are' : 'Diamonds are'} graded by IGI or GIA, and the certificate travels with your piece.`
                          : 'Gemstones are natural and accompanied by a Vaelora authenticity card.'}
                      </p>
                    ),
                  },
                  {
                    title: 'Shipping and Returns',
                    content: (
                      <p>
                        Complimentary insured shipping across India, typically within 4 to 7 working days. Made-to-order
                        pieces take 15 to 21 days. Returns are accepted within 15 days in original condition, and
                        exchanges within 30 days. See our <a className="link-underline text-charcoal" href="/policies/returns">returns policy</a>.
                      </p>
                    ),
                  },
                  {
                    title: 'Care',
                    content: (
                      <p>
                        Put your jewellery on last and take it off first. Avoid perfume, chlorine and household
                        cleaners. Clean gently with warm water, mild soap and a soft brush, then dry with a lint-free
                        cloth. Store pieces separately in the Vaelora pouch. Complimentary cleaning is offered once a
                        year.
                      </p>
                    ),
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section border-t border-gold/40" aria-labelledby="related">
          <div className="container">
            <SectionHeading eyebrow="Complete the Look" title="You may also like" id="related" className="mb-12 md:mb-16" />
            <ProductCarousel products={related} label="You may also like" />
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
