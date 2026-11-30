import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import {
  CURATED_HAMPERS,
  CUSTOM_HOOP_IMAGE,
  HERO_GIFT_IMAGE,
  STUDIO_WORKBENCH_IMAGE,
} from '../data/catalog';
import { PageRoute, ProductItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onAddToCart: (item: ProductItem) => void;
  onInspectProduct: (item: ProductItem) => void;
}

export function HomePage({ onNavigate, onAddToCart, onInspectProduct }: HomePageProps) {
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (item: ProductItem) => {
    onAddToCart(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId((prev) => (prev === item.id ? null : prev)), 1500);
  };

  return (
    <div className="flex flex-col">
      {/* Storefront Hero Split */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-0 bg-peach-soft items-stretch">
        <div className="bg-peach-soft px-6 sm:px-10 py-10 flex flex-col justify-center gap-5">
          <span className="font-label text-label-md uppercase text-primary/80">
            Aquracrafty Artisan Studio
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-primary text-balance">
            HAND-STITCHED KEEPSAKES
          </h1>
          <p className="font-body text-body-md text-primary max-w-md text-pretty">
            Bespoke botanical embroidery hoops, dried studio florals, and heirloom gift hampers
            crafted in small batches on natural European linen.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('gifting')}
              className="bg-primary text-on-primary rounded-sm px-5 py-2.5 font-label text-label-md uppercase inline-flex items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <span>Explore Gifting</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('customise')}
              className="bg-cream text-primary rounded-sm px-5 py-2.5 border border-dashed border-peach-stitch font-label text-label-md uppercase hover:bg-tag-butter transition-colors whitespace-nowrap"
            >
              Customise a Hoop
            </button>
          </div>
        </div>

        <div className="w-full h-full min-h-[260px] md:border-r-[12px] border-peach-soft overflow-hidden">
          <ResilientImage
            src={STUDIO_WORKBENCH_IMAGE}
            alt="Sunlit Aquracrafty embroidery workbench with wooden hoops and pastel cotton thread"
            className="w-full h-full min-h-[260px] max-h-[360px] object-cover"
          />
        </div>
      </section>

      {/* Featured Hampers */}
      <section className="px-6 md:px-10 py-10 bg-surface">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <h2 className="font-headline text-headline-lg uppercase text-primary">
              SIGNATURE HAMPERS
            </h2>
            <p className="font-body text-body-sm text-primary/80 mt-1">
              Ready to dispatch with satin ribbon and your handwritten message.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="font-label text-label-md uppercase text-primary underline underline-offset-4 hover:opacity-75 whitespace-nowrap self-start sm:self-auto"
          >
            View All Pieces
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto items-stretch">
          {CURATED_HAMPERS.map((item) => (
            <div key={item.id} className="drop-shadow-[0_4px_10px_rgba(79,42,74,0.10)]">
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
                    className="aspect-square w-full overflow-hidden rounded-md bg-cream"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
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
                    <p className="font-body text-body-sm text-primary/85">{item.description}</p>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="font-body text-body-sm text-primary font-semibold tabular-nums">
                        ${item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(item)}
                        className="bg-primary text-on-primary rounded-sm px-2.5 py-1.5 font-label text-label-sm uppercase inline-flex items-center gap-1 hover:opacity-90 transition-opacity"
                      >
                        {addedId === item.id ? (
                          <>
                            <Check className="w-3 h-3" />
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
          ))}
        </div>
      </section>

      {/* Studio Craft & Customisation Callout */}
      <section className="bg-lavender px-6 md:px-10 py-10">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="overflow-hidden rounded-sm border border-cream-border bg-cream shadow-sm aspect-[4/3]">
            <ResilientImage
              src={CUSTOM_HOOP_IMAGE}
              alt="Custom stitched botanical hoop with pastel embroidery threads"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-cream rounded-sm p-6 border border-dashed border-lavender-stitch flex flex-col gap-4">
            <h2 className="font-headline text-headline-lg uppercase text-primary">
              STITCH YOUR STORY
            </h2>
            <p className="font-body text-body-md text-primary/85 text-pretty">
              Pick your beechwood hoop diameter, linen weave, pastel thread palette, and custom
              monogram—previewed live before our studio stitches it by hand.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('customise')}
                className="bg-primary text-on-primary rounded-sm px-5 py-2.5 font-label text-label-md uppercase hover:opacity-90 transition-opacity"
              >
                Open Hoop Customiser
              </button>
              <button
                type="button"
                onClick={() => onNavigate('our-story')}
                className="bg-tag-linen text-primary rounded-sm px-4 py-2.5 border border-cream-border font-label text-label-md uppercase hover:bg-tag-butter transition-colors"
              >
                Read Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gift Wrapping Preview Strip */}
      <section className="px-6 md:px-10 py-8 bg-surface">
        <div className="max-w-4xl mx-auto bg-tag-linen border border-dashed border-peach-stitch rounded-sm p-5 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-sm overflow-hidden shrink-0 border border-cream-border">
              <ResilientImage
                src={HERO_GIFT_IMAGE}
                alt="Wrapped Aquracrafty gift boxes"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-title text-title-sm text-primary">
                Complimentary Satin Ribbon &amp; Handwritten Note
              </h3>
              <p className="font-body text-body-sm text-primary/80">
                Personalise your wrap style and message card before checkout.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('gifting')}
            className="bg-primary text-on-primary rounded-sm px-4 py-2 font-label text-label-md uppercase whitespace-nowrap shrink-0 hover:opacity-90"
          >
            Personalise Gift Wrap
          </button>
        </div>
      </section>
    </div>
  );
}
