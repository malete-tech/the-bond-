import { useState } from 'react';
import { DAY_ONE_AGENDA, DAY_TWO_AGENDA } from '../data/festivalData';
import type { AgendaItem, ModalMode } from '../types/festival';
import { SectionLabel } from './ui/Primitives';

interface AgendaSectionProps {
  onOpenModal: (mode: ModalMode) => void;
}

function AgendaRow({ item }: { item: AgendaItem }) {
  return (
    <div className="py-4 border-b border-ink-10 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-display font-semibold text-[15px] text-ink">{item.title}</h4>
        <span className="font-mono text-[11px] text-ink-60">
          {item.time ? `${item.time} · ${item.stage}` : item.stage}
        </span>
      </div>
      <p className="text-[13px] text-ink-60 leading-relaxed mt-1">{item.description}</p>
    </div>
  );
}

export function AgendaSection({ onOpenModal }: AgendaSectionProps) {
  const [filter, setFilter] = useState<'both' | 'day_one' | 'day_two'>('both');

  return (
    <>
      <section
        id="agenda"
        className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-ink-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <SectionLabel>Two-day programme flow</SectionLabel>
            <h2 className="font-display font-bold text-[30px] sm:text-[42px] leading-[1.06] tracking-[-0.03em] text-ink">
              Festival agenda
            </h2>
          </div>

          {/* Simple underline tabs (uncodixfy standard) */}
          <div className="flex items-center gap-5 border-b border-ink-10">
            {(
              [
                ['both', 'Both days'],
                ['day_one', 'Day One'],
                ['day_two', 'Day Two'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`pb-2 text-[13px] font-semibold border-b-2 -mb-px transition-colors cursor-pointer ${
                  filter === key
                    ? 'border-bond text-ink'
                    : 'border-transparent text-ink-60 hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid gap-12 ${
            filter === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl'
          }`}
        >
          {(filter === 'both' || filter === 'day_one') && (
            <div>
              <div className="pb-4 border-b-2 border-ink flex items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-[22px] text-ink">
                    Day One: The Foundation
                  </h3>
                  <p className="text-[13px] text-ink-60 mt-0.5">
                    MTF Anniversary, Magazine Launch, Exhibition &amp; Trustees
                  </p>
                </div>
                <span className="font-mono text-[11px] text-ink-60 shrink-0">Timings TBA</span>
              </div>
              <div>
                {DAY_ONE_AGENDA.map((item) => (
                  <AgendaRow key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}

          {(filter === 'both' || filter === 'day_two') && (
            <div>
              <div className="pb-4 border-b-2 border-bond flex items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-[22px] text-ink">
                    Day Two: The Celebration
                  </h3>
                  <p className="text-[13px] text-ink-60 mt-0.5">
                    Panels, Tech Games, Showcases &amp; Hackathon Finals
                  </p>
                </div>
                <span className="font-mono text-[11px] text-bond shrink-0">Provisional</span>
              </div>
              <div>
                {DAY_TWO_AGENDA.map((item) => (
                  <AgendaRow key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Open Band CTA directly across the canvas */}
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-16 bg-bond text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-[26px] sm:text-[32px] leading-[1.1] tracking-[-0.025em]">
              Ready to join THE BOND 2027?
            </h3>
            <p className="text-[14px] sm:text-[15px] text-white/85 mt-1.5">
              No tickets sold. Free registration for students, alumni, builders, and guests.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('register')}
              className="px-5 py-2.5 rounded-lg bg-white text-ink font-semibold text-[14px] hover:bg-mint-soft transition-colors cursor-pointer"
            >
              Register free
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('hackathon')}
              className="px-5 py-2.5 rounded-lg border border-white/30 text-white font-semibold text-[14px] hover:bg-white/10 transition-colors cursor-pointer"
            >
              Join hackathon
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
