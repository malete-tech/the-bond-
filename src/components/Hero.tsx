import { FESTIVAL_META } from '../data/festivalData';
import type { ModalMode } from '../types/festival';

interface HeroProps {
  onOpenModal: (mode: ModalMode) => void;
}

/**
 * Freeform open-canvas Hero sitting directly on the page background (zero enclosing box).
 */
export function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="px-5 sm:px-8 lg:px-12 pt-12 pb-12 sm:pt-16 sm:pb-16">
      <div className="max-w-3xl">
        <h2 className="font-display font-bold text-[38px] sm:text-[54px] xl:text-[64px] leading-[1.02] tracking-[-0.035em] text-ink">
          Celebrating our people, our journey, and our collective impact.
        </h2>
        <p className="mt-5 text-[16px] sm:text-[18px] text-ink-60 leading-relaxed max-w-2xl">
          Organised by <strong className="text-ink font-medium">{FESTIVAL_META.organiser}</strong>{' '}
          at Kwara State University, Malete. Two interconnected days:{' '}
          <strong className="text-ink font-medium">The Foundation</strong> (anniversary, magazine
          launch, exhibition, Board of Trustees) and{' '}
          <strong className="text-ink font-medium">The Celebration</strong> (panels, games,
          community showcases, and THE BOND Hackathon).
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenModal('register')}
            className="px-5 py-2.5 rounded-lg bg-bond text-white font-semibold text-[14px] hover:bg-bond-dark transition-colors cursor-pointer"
          >
            Reserve free spot
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('hackathon')}
            className="px-5 py-2.5 rounded-lg bg-ink text-white font-semibold text-[14px] hover:bg-ink-80 transition-colors cursor-pointer"
          >
            Apply for hackathon
          </button>
          <a
            href="#agenda"
            className="px-4 py-2.5 rounded-lg border border-ink-15 text-ink font-medium text-[14px] hover:bg-ink/5 transition-colors"
          >
            View agenda
          </a>
        </div>
      </div>

      {/* Hero photography showing Edition 01 builders collaborating */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-4">
        <figure className="md:col-span-8">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-ink-10">
            <img
              src="/_MG_9833.jpg"
              alt="KWASU students collaborating around a laptop during Edition 01"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-2 text-[12px] text-ink-60">
            Builders collaborating at KWASU Tech Festival Edition 01.
          </figcaption>
        </figure>
        <figure className="md:col-span-4">
          <div className="aspect-[4/3] md:aspect-auto md:h-[calc(100%-24px)] w-full overflow-hidden rounded-lg border border-ink-10">
            <img
              src="/_MG_9846.jpg"
              alt="Attendees smiling and reviewing work together at the festival desk"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-2 text-[12px] text-ink-60">
            Community energy across campus departments.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
