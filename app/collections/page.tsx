import type { Metadata } from 'next';
import CollectionHeader from '@/components/shop/CollectionHeader';
import ShopView from '@/components/shop/ShopView';
import { getAllProducts } from '@/lib/products';
import { parseShopParams } from '@/lib/search-params';

export const metadata: Metadata = {
  title: 'All Jewellery',
  description:
    'Explore Vaelora fine jewellery: diamond rings, earrings, necklaces, bangles and pendants in hallmarked gold and platinum.',
  alternates: { canonical: '/collections' },
  openGraph: { title: 'All Jewellery | Vaelora', url: '/collections' },
};

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { filters, sort } = parseShopParams(await searchParams);
  return (
    <div className="container pb-20">
      <CollectionHeader
        crumbs={[{ label: 'Collections' }]}
        eyebrow="The Collection"
        title="All Jewellery"
        description="Every Vaelora piece, from first diamonds to bridal heirlooms. Hallmarked, certified and finished by hand."
      />
      <ShopView key={JSON.stringify({ filters, sort })} products={getAllProducts()} initialFilters={filters} initialSort={sort} />
    </div>
  );
}
