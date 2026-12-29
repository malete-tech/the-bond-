import { motion } from 'framer-motion';
import { EASE_EXPO, Reveal, RevealStagger } from '../components/MotionPrimitives';
import { FIRST_EDITION_GALLERY } from '../data/festivalData';

interface GalleryPageProps {
  onSelectPhoto: (index: number) => void;
}

export function GalleryPage({ onSelectPhoto }: GalleryPageProps) {
  return (
    <section className="px-5 sm:px-8 lg:px-12 pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-ink-10">
      <Reveal immediate className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="font-display font-bold text-[36px] sm:text-[48px] leading-[1.04] tracking-[-0.035em] text-ink">
            Our first edition in frames
          </h1>
        </div>
        <p className="text-[13px] text-ink-60 max-w-xs">
          Click any photograph to open the full-size viewer.
        </p>
      </Reveal>

      <RevealStagger immediate stagger={0.06} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FIRST_EDITION_GALLERY.map((photo, idx) => (
          <motion.button
            key={photo.src}
            type="button"
            variants={{
              hidden: { opacity: 0, y: 18, scale: 0.98 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.52, ease: EASE_EXPO },
              },
            }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onSelectPhoto(idx)}
            className={`group text-left cursor-pointer ${idx === 0 ? 'sm:col-span-2' : ''}`}
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-ink-10">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </div>
          </motion.button>
        ))}
      </RevealStagger>
    </section>
  );
}
