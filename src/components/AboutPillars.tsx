import {
  DAY_ONE_EXHIBITION,
  FESTIVAL_META,
  THEMATIC_PILLARS,
  VALUE_STATS,
} from '../data/festivalData';
import { SectionLabel } from './ui/Primitives';

export function AboutPillars() {
  return (
    <>
      {/* Open-canvas About Section starts with a simple left label */}
      <section
        id="about"
        className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-ink-10"
      >
        <SectionLabel>What is KWASU Tech Festival?</SectionLabel>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <h2 className="lg:col-span-7 font-display font-bold text-[30px] sm:text-[40px] leading-[1.08] tracking-[-0.03em] text-ink">
            {FESTIVAL_META.positioning}
          </h2>
          <div className="lg:col-span-5 space-y-4 text-[15px] text-ink-60 leading-relaxed">
            <p>
              Beyond being a technology gathering, THE BOND celebrates the people, communities,
              achievements, and collective efforts behind the technology ecosystem at Kwara State
              University and Malete.
            </p>
            <p>
              The 2027 edition strengthens institutional memory, documents progress through the MTF
              magazine and impact report, and connects students, alumni, academics, and partners.
            </p>
          </div>
        </div>

        {/* Flat horizontal hairline stat row (NOT 4 rounded boxes) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-ink-10 mt-14 pt-8 gap-y-8 gap-x-6">
          {VALUE_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="font-display font-bold text-[34px] sm:text-[40px] leading-none tracking-[-0.03em] text-bond">
                {stat.value}
              </p>
              <p className="text-[14px] font-semibold text-ink pt-1">{stat.label}</p>
              <p className="text-[13px] text-ink-60">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Core Thematic Pillars, open hairline list */}
        <div className="mt-16 pt-12 border-t border-ink-10">
          <SectionLabel>Core thematic pillars</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {THEMATIC_PILLARS.map((pillar, idx) => (
              <div key={pillar.title} className="border-t border-ink-10 pt-4">
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-display font-semibold text-[18px] text-ink">
                    {pillar.title}
                  </h3>
                  <span className="font-mono text-[12px] text-ink-60">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-[14px] text-ink-60 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Day One Exhibition, open canvas and real photo pairing */}
      <section
        id="exhibition"
        className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-ink-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <SectionLabel>Day One · The Foundation</SectionLabel>
            <h2 className="font-display font-bold text-[28px] sm:text-[36px] leading-[1.08] tracking-[-0.03em] text-ink">
              Digital transformation exhibition &amp; milestones
            </h2>
            <p className="mt-4 text-[15px] text-ink-60 leading-relaxed">
              Interactive demonstrations across campus-focused initiatives initiated by Malete Tech
              Forum, paired with the official launch of the MTF magazine, impact report, and Board
              of Trustees inauguration.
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

          <div className="lg:col-span-7 divide-y divide-ink-10 border-y border-ink-10">
            {DAY_ONE_EXHIBITION.map((item) => (
              <div key={item.code} className="py-6 flex flex-col sm:flex-row sm:items-start gap-4">
                <span className="font-mono text-[13px] font-semibold text-bond shrink-0 sm:w-20">
                  Station {item.code}
                </span>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display font-semibold text-[19px] text-ink">
                      {item.title}
                    </h3>
                    <span className="text-[12px] text-ink-60">{item.category}</span>
                  </div>
                  <p className="text-[14px] text-ink-60 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
