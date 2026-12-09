/**
 * Core domain types. These mirror a typical headless-commerce product shape
 * so the JSON source can later be swapped for Shopify / Medusa without
 * touching UI components.
 */

export type Category = 'rings' | 'earrings' | 'necklaces' | 'bangles' | 'pendants';
export type Metal = '18k-gold' | '14k-gold' | 'platinum' | 'rose-gold';
export type Stone = 'diamond' | 'lab-grown-diamond' | 'gemstone' | 'none';
export type Occasion = 'everyday' | 'bridal' | 'gifting' | 'festive' | 'anniversary';

/** Raw product as stored in /data/products.json (images are keys). */
export interface ProductRecord {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: Category;
  metal: Metal;
  stone: Stone;
  price: number;
  compareAtPrice: number | null;
  weight: string;
  purity: string;
  carat: string;
  images: string[];
  description: string;
  tags: string[];
  occasion: Occasion[];
  isNew: boolean;
  isBestseller: boolean;
  createdAt: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

/** Product with resolved image URLs — what components consume. */
export interface Product extends Omit<ProductRecord, 'images'> {
  images: ProductImage[];
}

export interface CartItem {
  /** Unique line key: productId + metal + size */
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: ProductImage;
  metal: Metal;
  size?: string;
  unitPrice: number;
  quantity: number;
}
