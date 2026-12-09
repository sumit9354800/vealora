import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { getAllProducts } from '@/lib/products';
import { categoryLabels } from '@/lib/format';
import { posts } from '@/data/journal';
import { policies } from '@/data/policies';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticPaths = [
    '', '/collections', '/bridal', '/gifting', '/our-story', '/custom-design', '/certification',
    '/book-appointment', '/contact', '/journal',
  ];
  return [
    ...staticPaths.map((p) => ({ url: `${base}${p}`, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.7 })),
    ...Object.keys(categoryLabels).map((c) => ({ url: `${base}/collections/${c}`, priority: 0.8 })),
    ...getAllProducts().map((p) => ({ url: `${base}/product/${p.slug}`, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${base}/journal/${p.slug}`, lastModified: p.date, priority: 0.5 })),
    ...policies.map((p) => ({ url: `${base}/policies/${p.slug}`, priority: 0.3 })),
  ];
}
