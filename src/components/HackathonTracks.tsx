import {
  ECOSYSTEM_PARTNERS,
  HACKATHON_TIMELINE,
  HACKATHON_TRACKS,
  JUDGING_RUBRIC,
  PANEL_AREAS,
  TBD_SPEAKER_SLOTS,
} from '../data/festivalData';
import type { ModalMode } from '../types/festival';
import { SectionLabel } from './ui/Primitives';

interface HackathonTracksProps {
  onOpenModal: (mode: ModalMode) => void;
}

export function HackathonTracks({ onOpenModal }: HackathonTracksProps) {
  return (
    <>
      {/* Flagship Hackathon, freeform open layout */}
      <section
        id="hackathon"
        className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-ink-10"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <SectionLabel>Flagship innovation programme</SectionLabel>
            <h2 className="font-display font-bold text-[30px] sm:text-[42px] leading-[1.06] tracking-[-0.03em] text-ink">
              THE BOND Hackathon
            </h2>
            <p className="mt-3 text-[15px] text-ink-60 leading-relaxed">
              Building together. Solving real problems. Shaping the future. A three-week
              multidisciplinary build for 50–75 participants (teams of 3–5 or matched individuals),
              culminating in live Day Two pitches by 5 finalists. Proposed tech partner:{' '}
              <strong className="text-ink font-medium">OpenAI</strong> (subject to confirmation).
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal('hackathon')}
            className="self-start lg:self-auto px-5 py-2.5 rounded-lg bg-bond text-white text-[14px] font-semibold hover:bg-bond-dark transition-colors shrink-0 cursor-pointer"
          >
            Apply for hackathon
          </button>
        </div>

        {/* 3 Challenge Tracks separated by clean hairlines */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border-y border-ink-10 divide-y lg:divide-y-0 lg:divide-x divide-ink-10">
          {HACKATHON_TRACKS.map((track) => (
            <div key={track.id} className="py-7 lg:py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0">
              <span className="font-mono text-[12px] text-bond font-semibold">
                Track {track.number}
              </span>
              <h3 className="font-display font-semibold text-[22px] text-ink mt-2">
                {track.title}
              </h3>
              <p className="text-[14px] text-ink-60 leading-relaxed mt-2">{track.summary}</p>
              <p className="text-[13px] text-ink-80 mt-5 leading-relaxed">
                {track.areas.join(' · ')}
              </p>
            </div>
          ))}
        </div>

        {/* Timeline & 100-Point Rubric Side by Side */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 mt-14 items-start">
          <div className="xl:col-span-7">
            <h3 className="font-display font-semibold text-[20px] text-ink mb-5">
              Three-week build schedule
            </h3>
            <div className="divide-y divide-ink-10 border-t border-ink-10">
              {HACKATHON_TIMELINE.map((step) => (
                <div
                  key={step.phase}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                >
                  <span className="sm:col-span-3 font-mono text-[12px] font-semibold text-bond pt-0.5">
                    {step.phase}
                  </span>
                  <div className="sm:col-span-9">
                    <h4 className="text-[15px] font-semibold text-ink">{step.title}</h4>
                    <p className="text-[13px] text-ink-60 leading-relaxed mt-1">{step.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:col-span-5">
            <div className="flex items-baseline justify-between mb-5">
              <h3 className="font-display font-semibold text-[20px] text-ink">Judging rubric</h3>
              <span className="font-mono text-[12px] font-semibold text-ink-60">100 points</span>
            </div>
            <div className="divide-y divide-ink-10 border-y border-ink-10">
              {JUDGING_RUBRIC.map((row) => (
                <div key={row.criterion} className="py-3">
                  <div className="flex items-center justify-between text-[13px] mb-1.5">
                    <span className="text-ink">{row.criterion}</span>
                    <span className="font-mono font-semibold text-bond">{row.weight}</span>
                  </div>
                  <div className="h-1.5 w-full bg-ink/8 overflow-hidden rounded-sm">
                    <div
                      className="h-full bg-bond"
                      style={{ width: `${(row.weight / 20) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[12px] text-ink-60 mt-3">
              AI is encouraged where it genuinely solves the problem. It is not forced artificially.
            </p>
          </div>
        </div>
      </section>

      {/* Panel Areas + Real Tech Games Photo */}
      <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-ink-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <SectionLabel>Day Two · Panel conversations (no keynotes)</SectionLabel>
              <h2 className="font-display font-bold text-[28px] sm:text-[36px] leading-[1.08] tracking-[-0.03em] text-ink">
                Practical dialogue, not lectures.
              </h2>
            </div>

            <div className="divide-y divide-ink-10 border-y border-ink-10">
              {PANEL_AREAS.map((panel) => (
                <div key={panel.label} className="py-6">
                  <p className="font-mono text-[12px] text-bond font-semibold mb-1.5">
                    {panel.label}
                  </p>
                  <h3 className="font-display font-semibold text-[21px] text-ink">
                    {panel.title}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-[14px] text-ink-60 list-disc pl-5">
                    {panel.prompts.map((prompt) => (
                      <li key={prompt}>{prompt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Real Edition 01 Chess / Games Photo */}
          <div className="lg:col-span-5 space-y-4">
            <figure>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-ink-10">
                <img
                  src="/_MG_9842.jpg"
                  alt="Students playing chess during KWASU Tech Festival Edition 01 games session"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2 text-[12px] text-ink-60">
                Strategy and logic games at KWASU Tech Festival Edition 01.
              </figcaption>
            </figure>
            <figure>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-ink-10">
                <img
                  src="/_MG_9820.jpg"
                  alt="Attendee capturing moments at the KWASU Tech Festival banner"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2 text-[12px] text-ink-60">
                Moments captured during the first edition.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Speakers, Trustees & Partners, clean hairline rows */}
        <div className="mt-16 pt-12 border-t border-ink-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between mb-4">
              <SectionLabel>Speakers, judges &amp; trustees</SectionLabel>
              <button
                type="button"
                onClick={() => onOpenModal('partner')}
                className="text-[12px] font-semibold text-bond hover:underline cursor-pointer"
              >
                Apply as speaker / mentor ›
              </button>
            </div>
            <div className="divide-y divide-ink-10 border-y border-ink-10">
              {TBD_SPEAKER_SLOTS.map((slot) => (
                <div key={slot.role} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[15px] font-semibold text-ink">{slot.role}</p>
                    <p className="text-[13px] text-ink-60">{slot.subtitle}</p>
                  </div>
                  <span className="text-[12px] text-ink-60 shrink-0">{slot.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between mb-4">
              <SectionLabel>Built with our ecosystem</SectionLabel>
              <button
                type="button"
                onClick={() => onOpenModal('partner')}
                className="text-[12px] font-semibold text-bond hover:underline cursor-pointer"
              >
                Become a partner ›
              </button>
            </div>
            <div className="grid grid-cols-2 border-y border-ink-10 divide-y divide-ink-10">
              {ECOSYSTEM_PARTNERS.map((p) => (
                <div key={p.name} className="py-3.5 pr-4">
                  <p className="text-[14px] font-semibold text-ink">{p.name}</p>
                  <p className="text-[12px] text-ink-60">{p.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
