import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { CUSTOM_HOOP_IMAGE, CUSTOM_HOOP_OPTIONS } from '../data/catalog';
import { ProductItem } from '../types';

interface CustomisePageProps {
  onAddCustomToCart: (item: ProductItem) => void;
}

export function CustomisePage({ onAddCustomToCart }: CustomisePageProps) {
  const [sizeId, setSizeId] = useState(CUSTOM_HOOP_OPTIONS.sizes[1].id);
  const [fabricId, setFabricId] = useState(CUSTOM_HOOP_OPTIONS.fabrics[0].id);
  const [paletteId, setPaletteId] = useState(CUSTOM_HOOP_OPTIONS.palettes[0].id);
  const [motifId, setMotifId] = useState(CUSTOM_HOOP_OPTIONS.motifs[0].id);
  const [stitchText, setStitchText] = useState('With Love');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedSize =
    CUSTOM_HOOP_OPTIONS.sizes.find((s) => s.id === sizeId) ?? CUSTOM_HOOP_OPTIONS.sizes[1];
  const selectedFabric =
    CUSTOM_HOOP_OPTIONS.fabrics.find((f) => f.id === fabricId) ?? CUSTOM_HOOP_OPTIONS.fabrics[0];
  const selectedPalette =
    CUSTOM_HOOP_OPTIONS.palettes.find((p) => p.id === paletteId) ??
    CUSTOM_HOOP_OPTIONS.palettes[0];
  const selectedMotif =
    CUSTOM_HOOP_OPTIONS.motifs.find((m) => m.id === motifId) ?? CUSTOM_HOOP_OPTIONS.motifs[0];

  const handleAddCustom = () => {
    const cleanText = stitchText.trim() || 'Botanical Study';
    onAddCustomToCart({
      id: `custom-hoop-${selectedSize.id}-${selectedFabric.id}-${selectedPalette.id}-${selectedMotif.id}-${cleanText.toLowerCase().replace(/\s+/g, '-')}`,
      title: `Custom ${selectedSize.label} Embroidery Hoop`,
      description: `${selectedMotif.label} in ${selectedPalette.label} on ${selectedFabric.label} (“${cleanText}”)`,
      details: [
        `Size: ${selectedSize.label} (${selectedSize.diameterLabel})`,
        `Linen: ${selectedFabric.label}`,
        `Palette: ${selectedPalette.label}`,
        `Stitched phrase: “${cleanText}”`,
      ],
      price: selectedSize.price,
      category: 'hoops',
      tagColorClass: 'bg-tag-linen',
      image: CUSTOM_HOOP_IMAGE,
      alt: `Custom ${selectedSize.label} botanical embroidery hoop`,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  return (
    <div className="flex flex-col">
      <section className="bg-peach-soft px-6 md:px-10 py-9 border-b border-cream-border">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-primary">
            CUSTOMISE YOUR HOOP
          </h1>
          <p className="font-body text-body-md text-primary/90 max-w-xl mt-2">
            Design a bespoke hand-stitched keepsake hoop. Choose your beechwood ring size, natural
            linen weave, thread palette, and custom lettering.
          </p>
        </div>
      </section>

      <section className="bg-lavender px-6 md:px-10 py-10 flex-1">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Live Hoop Preview */}
          <div className="lg:col-span-5 bg-cream rounded-sm p-6 border border-cream-border shadow-sm flex flex-col items-center gap-4">
            <span className="font-label text-label-md uppercase text-primary/75">
              Live Studio Preview · {selectedSize.diameterLabel}
            </span>

            {/* Wooden Embroidery Hoop SVG Preview */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
              {/* Brass Tension Screw Clasp at top */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center z-10"
                aria-hidden="true"
              >
                <div className="w-8 h-2.5 bg-wood-hoop-dark rounded-sm border border-primary/20" />
                <div className="w-3 h-2 bg-butter-yellow border border-wood-hoop-dark" />
              </div>

              {/* Outer Beechwood Hoop Ring */}
              <div
                className="w-60 h-60 sm:w-64 sm:h-64 rounded-full p-3 shadow-[0_10px_24px_rgba(79,42,74,0.16)] flex items-center justify-center transition-all duration-200"
                style={{
                  background: 'linear-gradient(135deg, #C49A6C 0%, #9A7449 100%)',
                }}
              >
                {/* Inner Linen Canvas */}
                <div
                  className="w-full h-full rounded-full shadow-inner flex flex-col items-center justify-center p-5 relative overflow-hidden border-2 transition-colors duration-200"
                  style={{
                    backgroundColor: selectedFabric.hex,
                    borderColor: selectedFabric.border,
                  }}
                >
                  {/* Subtle Botanical Stitch SVG */}
                  <svg
                    viewBox="0 0 180 180"
                    className="w-40 h-40"
                    aria-label="Preview of stitched botanical motif"
                  >
                    {motifId === 'wreath' && (
                      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <circle
                          cx="90"
                          cy="90"
                          r="62"
                          stroke={selectedPalette.leaf}
                          strokeWidth="1.8"
                          strokeDasharray="4 4"
                        />
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => {
                          const rad = (angle * Math.PI) / 180;
                          const cx = 90 + Math.cos(rad) * 62;
                          const cy = 90 + Math.sin(rad) * 62;
                          return (
                            <circle
                              key={angle}
                              cx={cx}
                              cy={cy}
                              r={idx % 2 === 0 ? 5.5 : 4}
                              fill={
                                idx % 2 === 0
                                  ? selectedPalette.primary
                                  : selectedPalette.secondary
                              }
                            />
                          );
                        })}
                      </g>
                    )}

                    {motifId === 'bouquet' && (
                      <g fill="none" strokeLinecap="round">
                        <path
                          d="M90 146 Q88 110 72 78 M90 146 Q92 108 110 74 M90 146 L90 66"
                          stroke={selectedPalette.leaf}
                          strokeWidth="2.2"
                        />
                        <circle cx="72" cy="72" r="9" fill={selectedPalette.primary} />
                        <circle cx="110" cy="70" r="8" fill={selectedPalette.secondary} />
                        <circle cx="90" cy="58" r="10" fill={selectedPalette.primary} />
                        <circle cx="90" cy="58" r="3" fill="#F2D898" />
                        <ellipse
                          cx="78"
                          cy="115"
                          rx="8"
                          ry="3.5"
                          transform="rotate(-25 78 115)"
                          fill={selectedPalette.leaf}
                        />
                        <ellipse
                          cx="103"
                          cy="112"
                          rx="8"
                          ry="3.5"
                          transform="rotate(25 103 112)"
                          fill={selectedPalette.leaf}
                        />
                      </g>
                    )}

                    {motifId === 'lavender' && (
                      <g fill="none" strokeLinecap="round">
                        <path
                          d="M90 148 L90 54 M82 146 L68 74 M98 146 L112 74"
                          stroke={selectedPalette.leaf}
                          strokeWidth="2"
                        />
                        {[54, 66, 78, 90].map((y) => (
                          <g key={y}>
                            <ellipse cx="86" cy={y} rx="4" ry="2.6" fill={selectedPalette.primary} />
                            <ellipse
                              cx="94"
                              cy={y + 3}
                              rx="4"
                              ry="2.6"
                              fill={selectedPalette.secondary}
                            />
                          </g>
                        ))}
                        {[72, 84, 96].map((y, idx) => (
                          <g key={y}>
                            <circle
                              cx={68 + idx * 2}
                              cy={y}
                              r="3.2"
                              fill={selectedPalette.secondary}
                            />
                            <circle
                              cx={112 - idx * 2}
                              cy={y}
                              r="3.2"
                              fill={selectedPalette.primary}
                            />
                          </g>
                        ))}
                      </g>
                    )}
                  </svg>

                  {/* Custom Stitched Text */}
                  <div
                    className={`absolute inset-x-4 text-center ${
                      motifId === 'wreath' ? 'top-1/2 -translate-y-1/2' : 'bottom-5'
                    }`}
                  >
                    <p
                      className="font-display italic font-semibold text-sm sm:text-base truncate px-2"
                      style={{ color: selectedPalette.primary }}
                    >
                      {stitchText.trim() || 'With Love'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full border-t border-dashed border-cream-border pt-3 flex items-center justify-between text-primary">
              <span className="font-body text-body-sm">
                {selectedSize.label} · {selectedMotif.label}
              </span>
              <span className="font-title text-title-sm tabular-nums">${selectedSize.price}</span>
            </div>
          </div>

          {/* Right: Customisation Controls */}
          <div className="lg:col-span-7 bg-cream rounded-sm p-6 border border-cream-border shadow-sm flex flex-col gap-5">
            {/* 1. Size */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-primary">
                1. BEECHWOOD HOOP SIZE
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {CUSTOM_HOOP_OPTIONS.sizes.map((size) => {
                  const active = size.id === sizeId;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSizeId(size.id)}
                      className={`px-3 py-2.5 rounded-sm border text-left transition-colors ${
                        active
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-tag-linen text-primary border-cream-border hover:bg-tag-butter'
                      }`}
                    >
                      <div className="font-title text-title-sm">{size.label}</div>
                      <div
                        className={`font-body text-body-sm tabular-nums ${
                          active ? 'text-on-primary/85' : 'text-primary/75'
                        }`}
                      >
                        ${size.price} · {size.diameterLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Linen Fabric */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-primary">
                2. LINEN FABRIC WEAVE
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {CUSTOM_HOOP_OPTIONS.fabrics.map((fabric) => {
                  const active = fabric.id === fabricId;
                  return (
                    <button
                      key={fabric.id}
                      type="button"
                      onClick={() => setFabricId(fabric.id)}
                      className={`px-3 py-2 rounded-sm border flex items-center gap-2.5 transition-colors ${
                        active
                          ? 'border-primary bg-butter-yellow/60'
                          : 'border-cream-border bg-input-bg/50 hover:bg-tag-linen'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border shrink-0"
                        style={{ backgroundColor: fabric.hex, borderColor: fabric.border }}
                        aria-hidden="true"
                      />
                      <span className="font-body text-body-sm text-primary font-medium truncate">
                        {fabric.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Thread Palette & Motif */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md uppercase text-primary">
                  3. THREAD PALETTE
                </span>
                <div className="flex flex-col gap-2">
                  {CUSTOM_HOOP_OPTIONS.palettes.map((palette) => {
                    const active = palette.id === paletteId;
                    return (
                      <button
                        key={palette.id}
                        type="button"
                        onClick={() => setPaletteId(palette.id)}
                        className={`px-3 py-2 rounded-sm border flex items-center justify-between gap-2 transition-colors ${
                          active
                            ? 'border-primary bg-butter-yellow/60'
                            : 'border-cream-border bg-input-bg/50 hover:bg-tag-linen'
                        }`}
                      >
                        <span className="font-body text-body-sm text-primary font-medium">
                          {palette.label}
                        </span>
                        <span className="flex items-center gap-1" aria-hidden="true">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-primary/20"
                            style={{ backgroundColor: palette.primary }}
                          />
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-primary/20"
                            style={{ backgroundColor: palette.secondary }}
                          />
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-primary/20"
                            style={{ backgroundColor: palette.leaf }}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md uppercase text-primary">
                  4. BOTANICAL MOTIF
                </span>
                <div className="flex flex-col gap-2">
                  {CUSTOM_HOOP_OPTIONS.motifs.map((motif) => {
                    const active = motif.id === motifId;
                    return (
                      <button
                        key={motif.id}
                        type="button"
                        onClick={() => setMotifId(motif.id)}
                        className={`px-3 py-2 rounded-sm border text-left font-body text-body-sm font-medium transition-colors ${
                          active
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-input-bg/50 text-primary border-cream-border hover:bg-tag-linen'
                        }`}
                      >
                        {motif.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 5. Custom Stitched Lettering */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="custom-stitch-text"
                  className="font-label text-label-md uppercase text-primary"
                >
                  5. HAND-STITCHED WORDING OR INITIALS
                </label>
                <span className="font-body text-body-sm text-primary/65 tabular-nums">
                  {stitchText.length}/24
                </span>
              </div>
              <input
                id="custom-stitch-text"
                type="text"
                maxLength={24}
                value={stitchText}
                onChange={(e) => setStitchText(e.target.value)}
                placeholder="e.g. Clara &amp; Leo · 2026"
                className="w-full bg-input-bg text-primary placeholder:text-primary/55 font-body text-body-sm px-3 py-2.5 rounded-sm border border-cream-border focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {addedFeedback && (
              <div
                className="bg-butter-yellow text-primary px-3 py-2 rounded-sm border border-dashed border-peach-stitch font-body text-body-sm flex items-center gap-2"
                role="status"
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>Custom hoop added to your shopping bag!</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleAddCustom}
              className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary rounded-sm px-5 py-3 font-label text-label-md uppercase hover:opacity-90 transition-opacity"
            >
              <Sparkles className="w-4 h-4" />
              <span>ADD CUSTOM HOOP TO BAG · ${selectedSize.price}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
