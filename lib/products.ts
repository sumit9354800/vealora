/**
 * Product data access layer.
 * ------------------------------------------------------------------
 * All pages read products through these functions only. To move to
 * Shopify / Medusa / a database later, re-implement these functions
 * (make them async if needed) and the UI stays unchanged.
 */
import raw from '@/data/products.json';
import { productImages, fallbackImage } from '@/data/images';
import type { Category, Product, ProductRecord } from './types';

const records = raw as ProductRecord[];

function resolve(record: ProductRecord): Product {
  return {
    ...record,
    images: record.images.map((key) => {
      const img = productImages[key];
      return img ? { src: img.src, alt: `${record.name} — ${img.alt}` } : { ...fallbackImage, alt: record.name };
    }),
  };
}

const products: Product[] = records.map(resolve);

export const getAllProducts = (): Product[] => products;

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const getProductsByCategory = (category: Category): Product[] =>
  products.filter((p) => p.category === category);

export const getNewArrivals = (limit = 8): Product[] =>
  [...products]
    .filter((p) => p.isNew)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);

export const getBestsellers = (limit = 8): Product[] =>
  products.filter((p) => p.isBestseller).slice(0, limit);

export const getRelatedProducts = (product: Product, limit = 8): Product[] => {
  const sameCategory = products.filter((p) => p.category === product.category && p.id !== product.id);
  const others = products.filter(
    (p) => p.category !== product.category && p.id !== product.id && p.occasion.some((o) => product.occasion.includes(o)),
  );
  return [...sameCategory, ...others].slice(0, limit);
};

export const priceBounds = () => {
  const prices = products.map((p) => p.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
};
