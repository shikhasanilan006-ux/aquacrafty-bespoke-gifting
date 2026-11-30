import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { ProductItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (item: ProductItem) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
    >
      <div
        className="fixed inset-0 bg-primary/45 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl bg-surface border border-cream-border rounded-sm shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="bg-tag-linen aspect-square md:aspect-auto md:h-full overflow-hidden">
          <ResilientImage
            src={product.image}
            alt={product.alt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-label text-label-sm uppercase text-primary/70">
                  Aquracrafty Studio
                </span>
                <h2 className="font-headline text-headline-lg text-primary mt-0.5">
                  {product.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="p-1 text-primary hover:bg-tag-linen rounded-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="font-headline text-headline-sm text-primary tabular-nums">
              ${product.price}
            </div>

            <p className="font-body text-body-md text-primary/90 text-pretty">
              {product.description}
            </p>

            <div className="border-t border-dashed border-cream-border pt-3">
              <span className="font-label text-label-sm uppercase text-primary block mb-2">
                Included in This Piece
              </span>
              <ul className="flex flex-col gap-1.5 font-body text-body-sm text-primary/85">
                {product.details.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="text-peach-stitch mt-0.5" aria-hidden="true">
                      •
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="w-full bg-primary text-on-primary rounded-sm py-3 font-label text-label-md uppercase inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span>ADDED TO BAG</span>
              </>
            ) : (
              <span>ADD TO BAG · ${product.price}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
