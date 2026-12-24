import { Calendar } from 'lucide-react';
import { FESTIVAL_META } from '../data/festivalData';
import type { ModalMode } from '../types/festival';

interface DateSaveBarProps {
  onOpenModal: (mode: ModalMode) => void;
}

/**
 * Directly mirrors the centered date/clock section in the uploaded Openfield screenshot:
 * small link above, solid dark segmented display badge, short 2-line caption, single dark button.
 */
export function DateSaveBar({ onOpenModal }: DateSaveBarProps) {
  return (
    <section
      id="timer"
      className="px-5 sm:px-8 lg:px-12 py-20 sm:py-28 border-b border-ink-10 text-center"
    >
      <button
        type="button"
        onClick={() => onOpenModal('notify')}
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-bond hover:underline mb-6 cursor-pointer"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>Save the date ›</span>
      </button>

      {/* Sculptural Dark Segmented Badge matching screenshot */}
      <div className="flex justify-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 bg-ink text-white px-2.5 py-2 sm:px-4 sm:py-3 rounded-xl font-display font-bold text-[22px] sm:text-[36px] xl:text-[42px] leading-none tracking-[-0.03em] max-w-full">
          <span className="px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-lg bg-white/8">2027</span>
          <span className="px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-lg bg-white/8">
            APR 23 &amp; 24
          </span>
          <span className="text-mint text-[18px] sm:text-[28px]">·</span>
          <span className="px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-lg bg-white/8">KWASU</span>
        </div>
      </div>

      <p className="mt-6 text-[14px] sm:text-[15px] text-ink-60 max-w-md mx-auto leading-relaxed">
        {FESTIVAL_META.name}: {FESTIVAL_META.theme} takes place on {FESTIVAL_META.dates} at Kwara
        State University, Malete. Venue details to follow.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#location"
          className="px-5 py-2.5 rounded-lg bg-ink text-white text-[13px] font-semibold hover:bg-bond transition-colors"
        >
          View location
        </a>
        <button
          type="button"
          onClick={() => onOpenModal('notify')}
          className="px-5 py-2.5 rounded-lg border border-ink-15 text-ink text-[13px] font-medium hover:bg-ink/5 transition-colors cursor-pointer"
        >
          Notify me when announced
        </button>
      </div>
    </section>
  );
}
