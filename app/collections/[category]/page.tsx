import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CollectionHeader from '@/components/shop/CollectionHeader';
import ShopView from '@/components/shop/ShopView';
import { getProductsByCategory } from '@/lib/products';
import { categoryLabels } from '@/lib/format';
import { parseShopParams } from '@/lib/search-params';
import type { Category } from '@/lib/types';

const descriptions: Record<Category, string> = {
  rings: 'Solitaires, eternity bands and cocktail rings, set by hand in gold and platinum.',
  earrings: 'Everyday studs to wedding-season chandbalis, each pair balanced for comfort.',
  necklaces: 'Tennis necklaces, layered chains and bridal collars that sit softly at the collarbone.',
  bangles: 'Bangles, cuffs and tennis bracelets, made to be stacked or worn alone.',
  pendants: 'Solitaire, gemstone and personalised pendants on whisper-fine chains.',
};

const isCategory = (c: string): c is Category => c in categoryLabels;

export function generateStaticParams() {
  return Object.keys(categoryLabels).map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return {};
  const title = categoryLabels[category];
  return {
    title,
    description: descriptions[category],
    alternates: { canonical: `/collections/${category}` },
    openGraph: { title: `${title} | Vaelora`, description: descriptions[category], url: `/collections/${category}` },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { category } = await params;
  if (!isCategory(category)) notFound();
  const { filters, sort } = parseShopParams(await searchParams);
  const label = categoryLabels[category];

  return (
    <div className="container pb-20">
      <CollectionHeader
        crumbs={[{ label: 'Collections', href: '/collections' }, { label }]}
        eyebrow="Collections"
        title={label}
        description={descriptions[category]}
      />
      <ShopView key={JSON.stringify({ category, filters, sort })} products={getProductsByCategory(category)} initialFilters={filters} initialSort={sort} hideCategory />
    </div>
  );
}
