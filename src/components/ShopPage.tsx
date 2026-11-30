import { useState } from 'react';
import { Check } from 'lucide-react';
import { SHOP_CATALOG } from '../data/catalog';
import { ProductCategory, ProductItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface ShopPageProps {
  onAddToCart: (item: ProductItem) => void;
  onInspectProduct: (item: ProductItem) => void;
}

const FILTER_TABS: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Pieces' },
  { id: 'hampers', label: 'Gift Hampers' },
  { id: 'hoops', label: 'Embroidery Hoops' },
  { id: 'stationery', label: 'Ribbon & Stationery' },
];

export function ShopPage({ onAddToCart, onInspectProduct }: ShopPageProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | ProductCategory>('all');
  const [addedId, setAddedId] = useState<string | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? SHOP_CATALOG
      : SHOP_CATALOG.filter((item) => item.category === activeFilter);

  const handleAdd = (item: ProductItem) => {
    onAddToCart(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId((prev) => (prev === item.id ? null : prev)), 1500);
  };

  return (
    <div className="flex flex-col">
      <section className="bg-peach-soft px-6 md:px-10 py-9 border-b border-cream-border">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-primary">
              THE STUDIO SHOP
            </h1>
            <p className="font-body text-body-md text-primary/90 max-w-lg mt-2">
              Every hoop, keepsake hamper, and stationery kit is stitched and packed in small batches
              at our sunlit studio.
            </p>
          </div>
          <span className="font-body text-body-sm text-primary/80 tabular-nums">
            Showing {visibleItems.length} handcrafted pieces
          </span>
        </div>
      </section>

      <section className="px-6 md:px-10 py-8 bg-surface flex-1">
        <div className="max-w-4xl mx-auto">
          {/* Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter shop items"
            className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-cream-border"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-sm font-label text-label-md uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-tag-linen text-primary border border-cream-border hover:bg-tag-butter'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleItems.map((item) => {
              const isAdded = addedId === item.id;
              return (
                <div
                  key={item.id}
                  className="drop-shadow-[0_4px_10px_rgba(79,42,74,0.10)] transition-transform duration-state-change hover:-translate-y-0.5"
                >
                  <article
                    className={`hanging-tag-shape ${item.tagColorClass} h-full p-2.5 pt-7 relative flex flex-col justify-between`}
                  >
                    <span
                      className="absolute top-2.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-surface border border-peach-stitch/60 shadow-inner"
                      aria-hidden="true"
                    />
                    <div className="border border-dashed border-peach-stitch/60 rounded-sm p-3 flex-1 flex flex-col justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(item)}
                        className="aspect-square w-full overflow-hidden rounded-md bg-cream text-left group"
                      >
                        <ResilientImage
                          src={item.image}
                          alt={item.alt}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </button>

                      <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(item)}
                          className="font-title text-title-sm text-primary text-left hover:underline"
                        >
                          {item.title}
                        </button>
                        <p className="font-body text-body-sm text-primary/85 text-pretty">
                          {item.description}
                        </p>
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="font-body text-body-sm text-primary font-semibold tabular-nums">
                            ${item.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleAdd(item)}
                            className="bg-primary text-on-primary rounded-sm px-2.5 py-1.5 font-label text-label-sm uppercase inline-flex items-center gap-1 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3 h-3" strokeWidth={2.4} />
                                <span>ADDED</span>
                              </>
                            ) : (
                              <span>ADD TO BAG</span>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
