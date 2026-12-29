import { motion } from 'framer-motion';
import { Calendar, MapPin, Play } from 'lucide-react';
import type { PageRoute } from '../lib/router';
import type { ModalMode } from '../types/festival';
import { EASE_EXPO } from './MotionPrimitives';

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
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
        >
          <h1 className="font-display font-bold text-[36px] sm:text-[42px] leading-[1.03] tracking-[-0.03em] text-white">
            THE BOND
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-white/85 max-w-[34ch]">
            A two-day festival celebrating our people, our journey, and our collective impact across
            the KWASU tech ecosystem.
          </p>
        </motion.div>

        {/* Real Edition 01 Avatar Stack */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE_EXPO }}
          className="flex items-center gap-3"
        >
          <div className="flex -space-x-2">
            {['/photos/_MG_9814-800.jpg', '/photos/_MG_9833-800.jpg', '/photos/_MG_9846-800.jpg', '/photos/_MG_9898-800.jpg'].map(
              (src, idx) => (
                <motion.img
                  key={src}
                  src={src}
                  alt={`Edition 01 community member ${idx + 1}`}
                  decoding="async"
                  whileHover={{ y: -3, scale: 1.08, zIndex: 10 }}
                  transition={{ duration: 0.18, ease: EASE_EXPO }}
                  className="relative w-8 h-8 rounded-full object-cover object-top border-2 border-bond"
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
        </motion.div>

        {/* Date & Location Line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.14, ease: EASE_EXPO }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-white/90 pt-1"
        >
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-mint" />
            <span>Apr 23 &amp; 24, 2027</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-mint" />
            <span>KWASU, Malete</span>
          </span>
        </motion.div>

        {/* Embedded Real Photo */}
        <motion.button
          type="button"
          onClick={onOpenGallery}
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.985 }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE_EXPO }}
          className="group relative block w-full aspect-[16/10] overflow-hidden rounded-lg border border-white/15 text-left cursor-pointer"
        >
          <img
            src="/photos/_MG_9918-800.jpg"
            srcSet="/photos/_MG_9918-800.jpg 800w, /photos/_MG_9918-1400.jpg 1400w"
            sizes="380px"
            alt="KWASU Tech Festival Edition 01 community group photograph"
            decoding="async"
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
        </motion.button>
      </div>

      {/* Bottom Free Registration Action */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.28, ease: EASE_EXPO }}
        className="pt-6 mt-6 border-t border-white/15 space-y-2.5"
      >
        <div className="flex items-center justify-between text-[12px] text-white/80">
          <span>Entry</span>
          <span className="font-semibold text-white">Free · No tickets sold</span>
        </div>
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onOpenModal('register')}
          className="w-full py-3 px-4 rounded-lg bg-white text-ink font-semibold text-[14px] hover:bg-mint-soft transition-colors cursor-pointer"
        >
          Register free
        </motion.button>
      </motion.div>
    </aside>
  );
}
