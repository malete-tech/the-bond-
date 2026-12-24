import { useState } from 'react';
import {
  DAY_ONE_AGENDA,
  DAY_TWO_AGENDA,
  PANEL_AREAS,
  TBD_SPEAKER_SLOTS,
} from '../data/festivalData';
import type { AgendaItem, ModalMode } from '../types/festival';

interface AgendaPageProps {
  onOpenModal: (mode: ModalMode) => void;
}

function AgendaRow({ item }: { item: AgendaItem }) {
  return (
    <div className="py-4 border-b border-ink-10 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display font-semibold text-[15px] text-ink">{item.title}</h3>
        <span className="font-mono text-[11px] text-ink-60">
          {item.time ? `${item.time} · ${item.stage}` : item.stage}
        </span>
      </div>
      <p className="text-[13px] text-ink-60 leading-relaxed mt-1">{item.description}</p>
    </div>
  );
}

export function AgendaPage({ onOpenModal }: AgendaPageProps) {
  const [filter, setFilter] = useState<'both' | 'day_one' | 'day_two'>('both');

  return (
    <>
      <section className="px-5 sm:px-8 lg:px-12 pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-ink-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="font-display font-bold text-[36px] sm:text-[48px] leading-[1.04] tracking-[-0.035em] text-ink">
              Festival agenda &amp; panels
            </h1>
          </div>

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
                  <h2 className="font-display font-bold text-[22px] text-ink">
                    Day One: The Foundation
                  </h2>
                  <p className="text-[13px] text-ink-60 mt-0.5">
                    MTF Anniversary, Magazine Launch, Exhibition &amp; Trustees
                  </p>
                </div>
                <span className="font-mono text-[11px] text-ink-60 shrink-0">Timings TBA</span>
              </div>
              {DAY_ONE_AGENDA.map((item) => (
                <AgendaRow key={item.id} item={item} />
              ))}
            </div>
          )}

          {(filter === 'both' || filter === 'day_two') && (
            <div>
              <div className="pb-4 border-b-2 border-bond flex items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-display font-bold text-[22px] text-ink">
                    Day Two: The Celebration
                  </h2>
                  <p className="text-[13px] text-ink-60 mt-0.5">
                    Panels, Tech Games, Showcases &amp; Hackathon Finals
                  </p>
                </div>
                <span className="font-mono text-[11px] text-bond shrink-0">Provisional</span>
              </div>
              {DAY_TWO_AGENDA.map((item) => (
                <AgendaRow key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Panel Areas + Games Photo */}
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20 border-b border-ink-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display font-bold text-[28px] sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-ink">
                Practical dialogue, not lectures.
              </h2>
            </div>
            <div className="divide-y divide-ink-10 border-y border-ink-10">
              {PANEL_AREAS.map((panel) => (
                <div key={panel.label} className="py-6">
                  <p className="font-mono text-[12px] text-bond font-semibold mb-1.5">
                    {panel.label}
                  </p>
                  <h3 className="font-display font-semibold text-[20px] text-ink">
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

          <div className="lg:col-span-5 space-y-6">
            <figure>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-ink-10">
                <img
                  src="/_MG_9842.jpg"
                  alt="Students playing chess during Edition 01 games session"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2 text-[12px] text-ink-60">
                Strategy and logic games at KWASU Tech Festival Edition 01.
              </figcaption>
            </figure>

            <div>
              <div className="flex items-baseline justify-between mb-3">
                <h3 className="font-display font-semibold text-[18px] text-ink">
                  Speakers, judges &amp; trustees
                </h3>
                <button
                  type="button"
                  onClick={() => onOpenModal('partner')}
                  className="text-[12px] font-semibold text-bond hover:underline cursor-pointer"
                >
                  Apply ›
                </button>
              </div>
              <div className="divide-y divide-ink-10 border-y border-ink-10">
                {TBD_SPEAKER_SLOTS.map((slot) => (
                  <div key={slot.role} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[14px] font-semibold text-ink">{slot.role}</p>
                      <p className="text-[12px] text-ink-60">{slot.subtitle}</p>
                    </div>
                    <span className="text-[12px] text-ink-60 shrink-0">{slot.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
