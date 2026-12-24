import { Calendar, MapPin, Play } from 'lucide-react';
import type { PageRoute } from '../lib/router';
import type { ModalMode } from '../types/festival';

interface SplitHeroPassProps {
  onOpenModal: (mode: ModalMode) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenGallery: () => void;
}

/**
 * Full-height flush KWASU Emerald panel anchored to the left edge of the viewport on desktop.
 */
export function SplitHeroPass({
  onOpenModal,
  onNavigate,
  onOpenGallery,
}: SplitHeroPassProps) {
  return (
    <aside
      className="relative bg-bond text-white flex flex-col justify-between p-6 sm:p-7 lg:h-full lg:overflow-y-auto"
      aria-label="Festival Overview Panel"
    >
      <div className="space-y-6">
        {/* Display Headline */}
        <div>
          <h1 className="font-display font-bold text-[36px] sm:text-[42px] leading-[1.03] tracking-[-0.03em] text-white">
            THE BOND
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-white/85 max-w-[34ch]">
            A two-day festival celebrating our people, our journey, and our collective impact across
            the KWASU tech ecosystem.
          </p>
        </div>

        {/* Real Edition 01 Avatar Stack */}
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {['/_MG_9814.jpg', '/_MG_9833.jpg', '/_MG_9846.jpg', '/_MG_9898.jpg'].map(
              (src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt={`Edition 01 community member ${idx + 1}`}
                  className="w-8 h-8 rounded-full object-cover object-top border-2 border-bond"
                />
              ),
            )}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="text-[13px] font-medium text-white hover:underline cursor-pointer"
          >
            See Edition 01 community ›
          </button>
        </div>

        {/* Date & Location Line */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-white/90 pt-1">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-mint" />
            <span>Apr 23 &amp; 24, 2027</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-mint" />
            <span>KWASU, Malete</span>
          </span>
        </div>

        {/* Embedded Real Photo (matches Openfield left panel photo placement) */}
        <button
          type="button"
          onClick={onOpenGallery}
          className="group relative block w-full aspect-[16/10] overflow-hidden rounded-lg border border-white/15 text-left cursor-pointer"
        >
          <img
            src="/_MG_9918.jpg"
            alt="KWASU Tech Festival Edition 01 community group photograph"
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-ink text-[13px] font-semibold">
              <Play className="w-3.5 h-3.5 fill-ink" />
              Edition 01 gallery
            </span>
          </span>
          <span className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-medium text-white/95">
            <span>2 Days · 3 Tracks</span>
            <span>5 Finalists</span>
          </span>
        </button>
      </div>

      {/* Bottom Free Registration Action */}
      <div className="pt-6 mt-6 border-t border-white/15 space-y-2.5">
        <div className="flex items-center justify-between text-[12px] text-white/80">
          <span>Entry</span>
          <span className="font-semibold text-white">Free · No tickets sold</span>
        </div>
        <button
          type="button"
          onClick={() => onOpenModal('register')}
          className="w-full py-3 px-4 rounded-lg bg-white text-ink font-semibold text-[14px] hover:bg-mint-soft transition-colors cursor-pointer"
        >
          Register free
        </button>
      </div>
    </aside>
  );
}
