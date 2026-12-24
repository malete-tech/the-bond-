import { FIRST_EDITION_GALLERY } from '../data/festivalData';

interface GalleryPageProps {
  onSelectPhoto: (index: number) => void;
}

export function GalleryPage({ onSelectPhoto }: GalleryPageProps) {
  return (
    <section className="px-5 sm:px-8 lg:px-12 pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-ink-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="font-display font-bold text-[36px] sm:text-[48px] leading-[1.04] tracking-[-0.035em] text-ink">
            Our first edition in frames
          </h1>
        </div>
        <p className="text-[13px] text-ink-60 max-w-xs">
          Click any photograph to open the full-size viewer.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FIRST_EDITION_GALLERY.map((photo, idx) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => onSelectPhoto(idx)}
            className={`group text-left cursor-pointer ${idx === 0 ? 'sm:col-span-2' : ''}`}
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-ink-10">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-2.5 flex items-baseline justify-between gap-3">
              <p className="text-[13px] text-ink font-medium">{photo.caption}</p>
              <span className="font-mono text-[11px] text-ink-60 shrink-0">{photo.tag}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
