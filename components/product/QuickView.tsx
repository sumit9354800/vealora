'use client';

import Modal from '@/components/ui/Modal';
import SafeImage from '@/components/ui/SafeImage';
import ProductPurchase from './ProductPurchase';
import { useUI } from '@/store/ui';
import { categoryLabels } from '@/lib/format';

/** Global Quick View modal, opened from any ProductCard. */
export default function QuickView() {
  const { quickView: product, closeQuickView } = useUI();

  return (
    <Modal open={!!product} onClose={closeQuickView} title={product ? `Quick view: ${product.name}` : 'Quick view'}>
      {product && (
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square bg-ivory-dark md:aspect-auto md:min-h-[560px]">
            <SafeImage
              src={product.images[0].src}
              alt={product.images[0].alt}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>
          <div className="p-6 md:p-8">
            <p className="eyebrow">{categoryLabels[product.category]}</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight">{product.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">{product.description}</p>
            <div className="my-6 h-px bg-gold/40" />
            <ProductPurchase key={product.id} product={product} compact />
          </div>
        </div>
      )}
    </Modal>
  );
}
