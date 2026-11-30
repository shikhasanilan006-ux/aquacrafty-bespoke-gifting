import { useRef, useState } from 'react';
import { Check, Feather, Gift } from 'lucide-react';
import { CURATED_HAMPERS, HERO_GIFT_IMAGE, WRAP_STYLES } from '../data/catalog';
import { GiftPersonalisation, ProductItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface GiftingPageProps {
  onAddToCart: (item: ProductItem) => void;
  giftPersonalisation: GiftPersonalisation;
  onSaveGiftPersonalisation: (data: GiftPersonalisation) => void;
  onInspectProduct: (item: ProductItem) => void;
}

export function GiftingPage({
  onAddToCart,
  giftPersonalisation,
  onSaveGiftPersonalisation,
  onInspectProduct,
}: GiftingPageProps) {
  const hampersRef = useRef<HTMLElement>(null);
  const noteSectionRef = useRef<HTMLElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [wrapStyle, setWrapStyle] = useState(giftPersonalisation.wrapStyle);
  const [recipientName, setRecipientName] = useState(giftPersonalisation.recipientName);
  const [message, setMessage] = useState(giftPersonalisation.message);
  const [savedBannerVisible, setSavedBannerVisible] = useState(false);
  const [addedHamperId, setAddedHamperId] = useState<string | null>(null);

  const selectedWrapMeta =
    WRAP_STYLES.find((w) => w.value === wrapStyle) ?? WRAP_STYLES[0];

  const handleJumpToNotes = () => {
    noteSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      textareaRef.current?.focus();
    }, 350);
  };

  const handleJumpToHampers = () => {
    hampersRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddHamper = (hamper: ProductItem) => {
    onAddToCart(hamper);
    setAddedHamperId(hamper.id);
    setTimeout(() => {
      setAddedHamperId((current) => (current === hamper.id ? null : current));
    }, 1500);
  };

  const handleSaveNote = () => {
    onSaveGiftPersonalisation({
      wrapStyle,
      recipientName: recipientName.trim(),
      message: message.trim(),
      savedAt: Date.now(),
    });
    setSavedBannerVisible(true);
  };

  return (
    <div className="flex flex-col">
      {/* Ready to Gift Hero Split Band */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-0 bg-peach-soft items-stretch">
        <div className="bg-peach-soft px-6 sm:px-10 py-10 flex flex-col justify-center gap-5 relative z-20">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-primary text-left text-balance">
            READY TO GIFT
          </h1>
          <p className="font-body text-body-md text-primary max-w-md text-pretty">
            Curated keepsake hampers, satin ribbons, dried studio florals, and handwritten note
            cards—wrapped with care for every milestone.
          </p>
          <div className="flex flex-col items-start gap-3 pt-1">
            <button
              type="button"
              onClick={handleJumpToNotes}
              className="bg-cream text-primary rounded-sm px-5 py-2.5 border border-dashed border-peach-stitch shadow-md translate-x-2 hover:bg-tag-butter transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary inline-flex items-center gap-2"
            >
              <Feather className="w-3.5 h-3.5 text-peach-stitch" strokeWidth={1.8} />
              <span className="font-title text-title-sm">Handwritten Notes</span>
            </button>
            <button
              type="button"
              onClick={handleJumpToHampers}
              className="bg-cream text-primary rounded-sm px-5 py-2.5 border border-dashed border-peach-stitch shadow-md md:self-end md:-mr-16 -mt-1 hover:bg-tag-butter transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary inline-flex items-center gap-2"
            >
              <Gift className="w-3.5 h-3.5 text-peach-stitch" strokeWidth={1.8} />
              <span className="font-title text-title-sm">Hamper Setting</span>
            </button>
          </div>
        </div>

        <div className="w-full h-full min-h-[260px] md:border-r-[12px] border-peach-soft overflow-hidden">
          <ResilientImage
            src={HERO_GIFT_IMAGE}
            alt="Wrapped handmade gift boxes with pastel ribbons, wax seals, and dried flowers"
            className="w-full h-full min-h-[260px] max-h-[340px] object-cover rounded-none"
          />
        </div>
      </section>

      {/* Curated Gift Hampers (Cream) */}
      <section ref={hampersRef} id="curated-hampers-section" className="px-6 md:px-10 py-10 bg-surface">
        <div className="text-center mb-7">
          <h2 className="font-headline text-headline-lg uppercase text-primary text-balance">
            CURATED GIFT HAMPERS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto items-stretch">
          {CURATED_HAMPERS.map((hamper) => {
            const isAdded = addedHamperId === hamper.id;
            return (
              <div
                key={hamper.id}
                className="drop-shadow-[0_4px_10px_rgba(79,42,74,0.10)] transition-transform duration-state-change hover:-translate-y-0.5"
              >
                <article
                  className={`hanging-tag-shape ${hamper.tagColorClass} h-full p-2.5 pt-7 relative flex flex-col justify-between`}
                >
                  <span
                    className="absolute top-2.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-surface border border-peach-stitch/60 shadow-inner"
                    aria-hidden="true"
                  />
                  <div className="border border-dashed border-peach-stitch/60 rounded-sm p-3 flex-1 flex flex-col justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(hamper)}
                      className="aspect-square w-full overflow-hidden rounded-md bg-cream text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      aria-label={`View details for ${hamper.title}`}
                    >
                      <ResilientImage
                        src={hamper.image}
                        alt={hamper.alt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(hamper)}
                        className="font-title text-title-sm text-primary text-left hover:underline underline-offset-2"
                      >
                        {hamper.title}
                      </button>
                      <p className="font-body text-body-sm text-primary/85 text-pretty">
                        {hamper.description}
                      </p>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="font-body text-body-sm text-primary font-semibold tabular-nums">
                          ${hamper.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAddHamper(hamper)}
                          className="bg-primary text-on-primary rounded-sm px-2.5 py-1.5 font-label text-label-sm uppercase whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary inline-flex items-center gap-1"
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3 h-3" strokeWidth={2.4} />
                              <span>ADDED</span>
                            </>
                          ) : (
                            <span>ADD HAMPER</span>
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
      </section>

      {/* Personalise Your Gift Wrap & Handwritten Note (Dusty Lavender Band) */}
      <section ref={noteSectionRef} id="handwritten-note-section" className="w-full bg-lavender px-6 md:px-10 py-10">
        <div className="text-center mb-7">
          <h2 className="font-headline text-headline-lg uppercase text-primary text-balance">
            ADD A HANDWRITTEN NOTE
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-4xl mx-auto">
          {/* Left: Gift Wrap & Message Form */}
          <div className="lg:col-span-6 bg-cream rounded-sm p-5 border border-cream-border shadow-sm flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="wrap-select"
                className="font-label text-label-md uppercase text-primary"
              >
                1. RIBBON &amp; WRAP STYLE
              </label>
              <select
                id="wrap-select"
                value={wrapStyle}
                onChange={(e) => {
                  setWrapStyle(e.target.value);
                  setSavedBannerVisible(false);
                }}
                className="w-full bg-input-bg text-primary font-body text-body-sm px-3 py-2.5 rounded-sm border border-cream-border focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {WRAP_STYLES.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.value}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="recipient-name-input"
                className="font-label text-label-md uppercase text-primary"
              >
                2. RECIPIENT NAME (OPTIONAL)
              </label>
              <input
                id="recipient-name-input"
                type="text"
                maxLength={40}
                value={recipientName}
                onChange={(e) => {
                  setRecipientName(e.target.value);
                  setSavedBannerVisible(false);
                }}
                placeholder="e.g. Clara &amp; Julian"
                className="w-full bg-input-bg text-primary placeholder:text-primary/55 font-body text-body-sm px-3 py-2 rounded-sm border border-cream-border focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="gift-note-input"
                  className="font-label text-label-md uppercase text-primary"
                >
                  3. YOUR HANDWRITTEN MESSAGE
                </label>
                <span className="font-body text-body-sm text-primary/65 tabular-nums">
                  {message.length}/140
                </span>
              </div>
              <textarea
                ref={textareaRef}
                id="gift-note-input"
                rows={3}
                maxLength={140}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setSavedBannerVisible(false);
                }}
                placeholder="Write a warm note for your recipient..."
                className="w-full bg-input-bg text-primary placeholder:text-primary/60 font-body text-body-sm px-3 py-2 rounded-sm border border-cream-border focus:outline-none focus:ring-1 focus:ring-primary resize-none"
              />
            </div>

            {savedBannerVisible && (
              <div
                className="bg-butter-yellow text-primary px-3 py-2 rounded-sm border border-dashed border-peach-stitch font-body text-body-sm flex items-center gap-2"
                role="status"
              >
                <Check className="w-4 h-4 shrink-0" strokeWidth={2} />
                <span>Gift wrap and note saved to your shopping bag!</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleSaveNote}
              className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary rounded-sm px-5 py-2.5 font-label text-label-md uppercase transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
            >
              <span>SAVE GIFT WRAP &amp; NOTE</span>
            </button>
          </div>

          {/* Right: Live Tilted Note Card Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <article className="bg-cream text-primary rounded-sm p-6 sm:p-7 shadow-[0_8px_20px_rgba(79,42,74,0.12)] -rotate-1 hover:rotate-0 transition-transform duration-200 border border-dashed border-lavender-stitch max-w-sm w-full relative">
              {/* Ribbon corner swatch */}
              <div
                className="absolute top-0 left-5 w-8 h-3 rounded-b-sm shadow-xs"
                style={{ backgroundColor: selectedWrapMeta.ribbonColor }}
                aria-hidden="true"
              />

              {/* Wax Seal Motif */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex flex-col gap-0.5 pt-1">
                  <span className="font-label text-label-sm uppercase text-primary/65">
                    Handwritten Studio Card
                  </span>
                  <span className="font-body text-body-sm text-primary/80">
                    {selectedWrapMeta.botanical}
                  </span>
                </div>
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center border border-wood-hoop-dark/50 shadow-inner shrink-0"
                  style={{ backgroundColor: selectedWrapMeta.accentColor }}
                  aria-hidden="true"
                >
                  <span className="font-display text-sm font-semibold text-primary">A</span>
                </div>
              </div>

              <div className="border-t border-b border-dashed border-cream-border py-4 min-h-[124px] flex flex-col justify-between gap-3">
                <p className="font-display text-sm text-primary/85 italic">
                  {recipientName.trim() ? `Dear ${recipientName.trim()},` : 'Dearest friend,'}
                </p>
                <p className="font-display italic text-[15px] leading-relaxed text-primary text-pretty break-words">
                  {message.trim()
                    ? `“${message.trim()}”`
                    : '“Wishing you warm mornings, quiet joy, and handmade memories to keep for years to come.”'}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 text-primary/75 font-body text-body-sm">
                <span className="truncate">{wrapStyle}</span>
                <span className="font-title text-title-sm text-primary shrink-0">Aquracrafty</span>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
