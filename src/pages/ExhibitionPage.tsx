import { ECOSYSTEM_PARTNERS, THEMATIC_PILLARS } from '../data/festivalData';
import type { ModalMode } from '../types/festival';

interface ExhibitionPageProps {
  onOpenModal: (mode: ModalMode) => void;
}

export function ExhibitionPage({ onOpenModal }: ExhibitionPageProps) {
  return (
    <>
      <section className="px-5 sm:px-8 lg:px-12 pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-ink-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h1 className="font-display font-bold text-[34px] sm:text-[44px] leading-[1.05] tracking-[-0.03em] text-ink">
              Exhibition &amp; milestones
            </h1>
            <p className="mt-4 text-[15px] text-ink-60 leading-relaxed">
              Showcasing innovation, documenting progress, and transforming our campus through
              interactive project demonstrations, the MTF magazine launch, impact report release,
              and Board of Trustees inauguration.
            </p>
            <figure className="mt-7">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-ink-10">
                <img
                  src="/_MG_9814.jpg"
                  alt="Volunteers and team members at KWASU Tech Festival Edition 01"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2 text-[12px] text-ink-60">
                Team and volunteers stewarding Edition 01.
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 border-y border-ink-10 py-10 sm:py-14 flex flex-col items-start justify-center">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md border border-bond/25 bg-bond-10 text-bond text-[12px] font-semibold">
              Coming soon
            </span>
            <h2 className="font-display font-bold text-[24px] sm:text-[28px] tracking-[-0.025em] text-ink mt-4">
              Exhibition list coming soon
            </h2>
            <p className="text-[15px] text-ink-60 leading-relaxed mt-2.5 max-w-lg">
              We are finalising the curated lineup of digital transformation projects and campus
              demonstrations for Day One. Want to showcase your project or community initiative?
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('partner')}
              className="mt-6 px-5 py-2.5 rounded-lg bg-ink text-white text-[13px] font-semibold hover:bg-bond transition-colors cursor-pointer"
            >
              Submit a project to exhibit
            </button>
          </div>
        </div>
      </section>

      {/* Core Thematic Pillars */}
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20 border-b border-ink-10">
        <h2 className="font-display font-bold text-[24px] sm:text-[28px] tracking-[-0.025em] text-ink mb-6">
          Core thematic pillars
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {THEMATIC_PILLARS.map((pillar, idx) => (
            <div key={pillar.title} className="border-t border-ink-10 pt-4">
              <div className="flex items-baseline justify-between gap-2 mb-2">
                <h2 className="font-display font-semibold text-[18px] text-ink">{pillar.title}</h2>
                <span className="font-mono text-[12px] text-ink-60">0{idx + 1}</span>
              </div>
              <p className="text-[14px] text-ink-60 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ecosystem Partners */}
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20 border-b border-ink-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <h2 className="font-display font-bold text-[24px] sm:text-[28px] tracking-[-0.025em] text-ink">
            Built with our ecosystem
          </h2>
          <button
            type="button"
            onClick={() => onOpenModal('partner')}
            className="text-[13px] font-semibold text-bond hover:underline cursor-pointer"
          >
            Become a 2027 partner ›
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 border-y border-ink-10 divide-y divide-ink-10">
          {ECOSYSTEM_PARTNERS.map((p) => (
            <div key={p.name} className="py-4 pr-4">
              <p className="text-[14px] font-semibold text-ink">{p.name}</p>
              <p className="text-[12px] text-ink-60">{p.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
