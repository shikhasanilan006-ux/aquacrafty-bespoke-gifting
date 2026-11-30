import { STUDIO_WORKBENCH_IMAGE } from '../data/catalog';
import { PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

interface OurStoryPageProps {
  onNavigate: (route: PageRoute) => void;
}

const CRAFT_PILLARS = [
  {
    number: '01',
    title: 'European Linen & Beechwood',
    description:
      'Every hoop starts with unbleached linen stretched tight across smooth sanded beechwood rings fitted with solid brass clasps.',
    bgClass: 'bg-tag-linen',
  },
  {
    number: '02',
    title: 'Slow Hand-Stitched Florals',
    description:
      'Using six-strand mercerised cotton in muted plum, soft peach, and lavender tones, each wildflower stem is stitched entirely by hand.',
    bgClass: 'bg-tag-butter',
  },
  {
    number: '03',
    title: 'Wax Seals & Studio Florals',
    description:
      'Before leaving our table, every hamper is tied with double-faced satin ribbon, tucked with dried chamomile, and sealed with your note.',
    bgClass: 'bg-blush-pink',
  },
];

export function OurStoryPage({ onNavigate }: OurStoryPageProps) {
  return (
    <div className="flex flex-col">
      {/* Studio Story Hero */}
      <section className="grid grid-cols-1 md:grid-cols-2 bg-peach-soft items-stretch">
        <div className="px-6 sm:px-10 py-10 flex flex-col justify-center gap-4">
          <span className="font-label text-label-md uppercase text-primary/80">
            Our Craft &amp; Studio
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-primary text-balance">
            MADE BY HAND, WRAPPED TO KEEP
          </h1>
          <p className="font-body text-body-md text-primary max-w-md text-pretty">
            Aquracrafty began around a single oak workbench with a basket of botanical threads and a
            simple belief: thoughtful gifts should carry the warmth of the hands that made them.
          </p>
        </div>

        <div className="min-h-[260px] md:border-r-[12px] border-peach-soft overflow-hidden">
          <ResilientImage
            src={STUDIO_WORKBENCH_IMAGE}
            alt="Aquracrafty sunlit artisan studio workbench"
            className="w-full h-full min-h-[260px] max-h-[340px] object-cover"
          />
        </div>
      </section>

      {/* 3 Craftsmanship Pillars */}
      <section className="px-6 md:px-10 py-10 bg-surface">
        <div className="text-center mb-7">
          <h2 className="font-headline text-headline-lg uppercase text-primary">
            FROM THREAD TO KEEPSAKE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto items-stretch">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar.number} className="drop-shadow-[0_4px_10px_rgba(79,42,74,0.10)]">
              <article
                className={`hanging-tag-shape ${pillar.bgClass} h-full p-2.5 pt-7 relative flex flex-col`}
              >
                <span
                  className="absolute top-2.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-surface border border-peach-stitch/60 shadow-inner"
                  aria-hidden="true"
                />
                <div className="border border-dashed border-peach-stitch/60 rounded-sm p-4 flex-1 flex flex-col gap-3">
                  <span className="font-headline text-headline-lg text-primary/70 tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="font-title text-title-sm text-primary">{pillar.title}</h3>
                  <p className="font-body text-body-sm text-primary/85 text-pretty">
                    {pillar.description}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* Studio Invitation Band */}
      <section className="bg-lavender px-6 md:px-10 py-10">
        <div className="max-w-3xl mx-auto bg-cream rounded-sm p-6 sm:p-8 border border-dashed border-lavender-stitch text-center flex flex-col items-center gap-4">
          <h2 className="font-headline text-headline-lg uppercase text-primary">
            CURATE A GIFT FOR SOMEONE DEAR
          </h2>
          <p className="font-body text-body-md text-primary/85 max-w-lg text-pretty">
            Choose one of our ready-to-gift hampers or design a bespoke embroidered hoop tailored to
            their favourite colours and milestone.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('gifting')}
              className="bg-primary text-on-primary rounded-sm px-5 py-2.5 font-label text-label-md uppercase hover:opacity-90 transition-opacity"
            >
              Browse Hampers
            </button>
            <button
              type="button"
              onClick={() => onNavigate('customise')}
              className="bg-tag-linen text-primary rounded-sm px-5 py-2.5 border border-cream-border font-label text-label-md uppercase hover:bg-tag-butter transition-colors"
            >
              Customise a Hoop
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
