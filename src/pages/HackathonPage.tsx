import { Check } from 'lucide-react';
import {
  HACKATHON_TIMELINE,
  HACKATHON_TRACKS,
  JUDGING_RUBRIC,
} from '../data/festivalData';
import type { ModalMode } from '../types/festival';

interface HackathonPageProps {
  onOpenModal: (mode: ModalMode) => void;
}

const SUBMISSION_CHECKLIST = [
  'Project title and multidisciplinary team details (3–5 members)',
  'Clear problem statement and target beneficiaries',
  'Prototype or working demonstration',
  'Technology stack and tools used',
  'Explanation of AI integration (where applicable)',
  'Expected impact, scalability, and continuity plan',
  'Demo video and repository / technical documentation',
];

export function HackathonPage({ onOpenModal }: HackathonPageProps) {
  return (
    <>
      {/* Page Header */}
      <section className="px-5 sm:px-8 lg:px-12 pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-ink-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="font-display font-bold text-[36px] sm:text-[50px] leading-[1.03] tracking-[-0.035em] text-ink">
              THE BOND Hackathon
            </h1>
            <p className="mt-4 text-[16px] text-ink-60 leading-relaxed">
              Building together. Solving real problems. Shaping the future. A three-week
              multidisciplinary build for 50–75 participants culminating in live Day Two pitches by
              5 finalist teams. Proposed tech partner:{' '}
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

        {/* Participation Snapshot */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-ink-10 mt-10 pt-6 gap-y-5 gap-x-6 text-[13px]">
          <div>
            <p className="text-ink-60">Capacity</p>
            <p className="font-display font-bold text-[20px] text-ink mt-0.5">50–75 builders</p>
          </div>
          <div>
            <p className="text-ink-60">Team size</p>
            <p className="font-display font-bold text-[20px] text-ink mt-0.5">3–5 members</p>
          </div>
          <div>
            <p className="text-ink-60">Build window</p>
            <p className="font-display font-bold text-[20px] text-ink mt-0.5">3 weeks</p>
          </div>
          <div>
            <p className="text-ink-60">Final showcase</p>
            <p className="font-display font-bold text-[20px] text-ink mt-0.5">5 finalists · Top 3</p>
          </div>
        </div>
      </section>

      {/* Three Challenge Tracks */}
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20 border-b border-ink-10">
        <h2 className="font-display font-bold text-[24px] sm:text-[28px] tracking-[-0.025em] text-ink mb-6">
          Challenge tracks
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 border-y border-ink-10 divide-y lg:divide-y-0 lg:divide-x divide-ink-10">
          {HACKATHON_TRACKS.map((track) => (
            <div key={track.id} className="py-7 lg:py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0">
              <span className="font-mono text-[12px] text-bond font-semibold">
                Track {track.number}
              </span>
              <h2 className="font-display font-semibold text-[22px] text-ink mt-2">
                {track.title}
              </h2>
              <p className="text-[14px] text-ink-60 leading-relaxed mt-2">{track.summary}</p>
              <p className="text-[13px] text-ink-80 mt-5 leading-relaxed">
                {track.areas.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline & 100-Point Rubric */}
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20 border-b border-ink-10">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
          <div className="xl:col-span-7">
            <h2 className="font-display font-bold text-[22px] text-ink mb-4">
              Build programme &amp; timeline
            </h2>
            <div className="divide-y divide-ink-10 border-y border-ink-10">
              {HACKATHON_TIMELINE.map((step) => (
                <div
                  key={step.phase}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                >
                  <span className="sm:col-span-3 font-mono text-[12px] font-semibold text-bond pt-0.5">
                    {step.phase}
                  </span>
                  <div className="sm:col-span-9">
                    <h3 className="text-[16px] font-semibold text-ink">{step.title}</h3>
                    <p className="text-[14px] text-ink-60 leading-relaxed mt-1">{step.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:col-span-5">
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="font-display font-bold text-[22px] text-ink">Judging rubric</h2>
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

      {/* Submission Requirements & Photo */}
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20 border-b border-ink-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-display font-bold text-[26px] sm:text-[32px] leading-[1.1] tracking-[-0.025em] text-ink">
              What every team submits
            </h2>
            <ul className="mt-6 space-y-3">
              {SUBMISSION_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-ink-80">
                  <Check className="w-4 h-4 text-bond shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-ink-10">
              <img
                src="/photos/_MG_9833-800.jpg"
                srcSet="/photos/_MG_9833-800.jpg 800w, /photos/_MG_9833-1400.jpg 1400w"
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="Students collaborating on a laptop during KWASU Tech Festival Edition 01"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 sm:px-8 lg:px-12 py-14 bg-bond text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-[26px] sm:text-[32px] leading-[1.1]">
              Ready to build with us?
            </h2>
            <p className="text-[14px] text-white/85 mt-1.5">
              Apply as an individual to get matched, or register an existing team of 3–5.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal('hackathon')}
            className="self-start md:self-auto px-5 py-2.5 rounded-lg bg-white text-ink font-semibold text-[14px] hover:bg-mint-soft transition-colors cursor-pointer"
          >
            Submit hackathon application
          </button>
        </div>
      </section>
    </>
  );
}
