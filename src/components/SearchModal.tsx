import { useEffect, useRef, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { SHOP_CATALOG } from '../data/catalog';
import { ProductItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: ProductItem) => void;
  onInspectProduct: (item: ProductItem) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onAddToCart,
  onInspectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [addedId, setAddedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? SHOP_CATALOG.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.description.toLowerCase().includes(trimmed) ||
          item.category.toLowerCase().includes(trimmed),
      )
    : SHOP_CATALOG;

  const handleAdd = (item: ProductItem) => {
    onAddToCart(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId((prev) => (prev === item.id ? null : prev)), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-14 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search store"
    >
      <div
        className="fixed inset-0 bg-primary/45 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl bg-surface border border-cream-border rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[78vh]">
        <div className="px-4 py-3 border-b border-cream-border flex items-center gap-3 bg-cream">
          <Search className="w-4 h-4 text-primary/70 shrink-0" />
          <label htmlFor="store-search-input" className="sr-only">
            Search hampers, embroidery hoops, and gift kits
          </label>
          <input
            ref={inputRef}
            id="store-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search anniversary hamper, wildflower hoop, ribbon..."
            className="flex-1 bg-transparent text-primary placeholder:text-primary/50 font-body text-body-md focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 text-primary hover:bg-tag-linen rounded-sm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 flex flex-col gap-3">
          {matches.length === 0 ? (
            <p className="text-center font-body text-body-sm text-primary/75 py-8">
              No studio pieces matched “{query}”. Try searching “hamper”, “hoop”, or “ribbon”.
            </p>
          ) : (
            matches.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 bg-tag-linen/50 border border-cream-border rounded-sm p-2.5"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onInspectProduct(item);
                  }}
                  className="w-14 h-14 rounded-sm overflow-hidden bg-cream shrink-0"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInspectProduct(item);
                    }}
                    className="font-title text-title-sm text-primary hover:underline text-left block truncate"
                  >
                    {item.title}
                  </button>
                  <p className="font-body text-body-sm text-primary/75 truncate">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-body text-body-sm font-semibold text-primary tabular-nums">
                    ${item.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAdd(item)}
                    className="bg-primary text-on-primary rounded-sm px-2.5 py-1.5 font-label text-label-sm uppercase inline-flex items-center gap-1 hover:opacity-90"
                  >
                    {addedId === item.id ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Added</span>
                      </>
                    ) : (
                      <span>Add</span>
                    )}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
