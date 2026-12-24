import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { COMMUNITY_QUOTES, FIRST_EDITION_GALLERY } from '../data/festivalData';
import { SectionLabel } from './ui/Primitives';

interface GallerySectionProps {
  lightboxIndex: number | null;
  setLightboxIndex: (index: number | null) => void;
}

export function GallerySection({ lightboxIndex, setLightboxIndex }: GallerySectionProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const currentQuote = COMMUNITY_QUOTES[quoteIdx];

  const handlePrevPhoto = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + FIRST_EDITION_GALLERY.length) % FIRST_EDITION_GALLERY.length,
    );
  };

  const handleNextPhoto = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % FIRST_EDITION_GALLERY.length);
  };

  return (
    <>
      {/* Full-width Editorial Statement Band */}
      <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 bg-ink text-canvas">
        <div className="flex items-center justify-between gap-4 mb-6">
          <p className="text-[13px] font-medium text-mint">THE BOND statement</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous statement"
              onClick={() =>
                setQuoteIdx((i) => (i - 1 + COMMUNITY_QUOTES.length) % COMMUNITY_QUOTES.length)
              }
              className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next statement"
              onClick={() => setQuoteIdx((i) => (i + 1) % COMMUNITY_QUOTES.length)}
              className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <blockquote className="max-w-3xl">
          <p className="font-display font-semibold text-[22px] sm:text-[30px] leading-[1.25] tracking-[-0.02em] text-white">
            {currentQuote.quote}
          </p>
          <footer className="mt-5 text-[13px] text-canvas/70">
            <strong className="text-white font-medium">{currentQuote.author}</strong>,{' '}
            {currentQuote.role}
          </footer>
        </blockquote>
      </section>

      {/* Complete Edition 01 Photo Archive, open canvas grid */}
      <section
        id="gallery"
        className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-ink-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <SectionLabel>Edition 01 archive</SectionLabel>
            <h2 className="font-display font-bold text-[28px] sm:text-[38px] leading-[1.08] tracking-[-0.03em] text-ink">
              Our first edition in frames
            </h2>
          </div>
          <p className="text-[13px] text-ink-60 max-w-xs">
            Click any photograph to inspect full size.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {FIRST_EDITION_GALLERY.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group text-left cursor-pointer ${
                idx === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <div
                className={`w-full overflow-hidden rounded-lg border border-ink-10 ${
                  idx === 0 ? 'aspect-[4/3] md:h-full md:aspect-auto' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              {idx !== 0 && (
                <p className="mt-1.5 text-[12px] text-ink-60 line-clamp-1">{photo.caption}</p>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[70] bg-ink/90 p-4 sm:p-8 flex items-center justify-center"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Edition 01 photo viewer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-surface rounded-lg overflow-hidden border border-ink-10"
          >
            <button
              type="button"
              aria-label="Close photo viewer"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-lg bg-ink text-white flex items-center justify-center hover:bg-bond transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative bg-ink flex items-center justify-center max-h-[75vh]">
              <img
                src={FIRST_EDITION_GALLERY[lightboxIndex].src}
                alt={FIRST_EDITION_GALLERY[lightboxIndex].alt}
                className="max-h-[75vh] w-full object-contain"
              />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={handlePrevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-surface text-ink flex items-center justify-center hover:bg-mint-soft transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={handleNextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-surface text-ink flex items-center justify-center hover:bg-mint-soft transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 py-3.5 flex items-center justify-between gap-4 border-t border-ink-10">
              <p className="text-[13px] text-ink">{FIRST_EDITION_GALLERY[lightboxIndex].caption}</p>
              <span className="font-mono text-[12px] text-ink-60 shrink-0">
                {lightboxIndex + 1} / {FIRST_EDITION_GALLERY.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
