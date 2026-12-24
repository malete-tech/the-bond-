import { Check } from 'lucide-react';
import { FESTIVAL_META, PARTICIPATION_PATHWAYS } from '../data/festivalData';
import type { ModalMode } from '../types/festival';
import { SectionLabel } from './ui/Primitives';

interface LocationAndPathwaysProps {
  onOpenModal: (mode: ModalMode) => void;
}

export function LocationAndPathways({ onOpenModal }: LocationAndPathwaysProps) {
  return (
    <>
      {/* Host Campus Location */}
      <section
        id="location"
        className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-ink-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <SectionLabel>Host campus</SectionLabel>
            <h2 className="font-display font-bold text-[28px] sm:text-[38px] leading-[1.08] tracking-[-0.03em] text-ink">
              Kwara State University, Malete
            </h2>
            <p className="text-[15px] text-ink-60 leading-relaxed">
              Bringing students, faculty, alumni, industry professionals, and innovation communities
              together in Malete, Kwara State, Nigeria. Exact hall and venue capacity to be
              confirmed.
            </p>
            <dl className="grid grid-cols-2 gap-6 pt-4 border-t border-ink-10">
              <div>
                <dt className="text-[12px] text-ink-60">Location</dt>
                <dd className="text-[14px] font-semibold text-ink mt-1">
                  Malete, Kwara State, Nigeria
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-ink-60">Venue</dt>
                <dd className="text-[14px] font-semibold text-ink mt-1">
                  {FESTIVAL_META.venueStatus}
                </dd>
              </div>
            </dl>
            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('notify')}
                className="px-5 py-2.5 rounded-lg bg-ink text-white text-[13px] font-semibold hover:bg-bond transition-colors cursor-pointer"
              >
                Get date &amp; venue alert
              </button>
              <a
                href={FESTIVAL_META.website}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg border border-ink-15 text-ink text-[13px] font-medium hover:bg-ink/5 transition-colors"
              >
                Official website
              </a>
            </div>
          </div>

          <figure className="lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-ink-10">
              <img
                src="/_MG_9898.jpg"
                alt="Malete Tech Forum organisers at KWASU Tech Festival Edition 01"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-2 text-[12px] text-ink-60">
              Organisers from Malete Tech Forum (MTF), Kwara State University.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Free Participation Pathways (NO ticket sales) */}
      <section
        id="participate"
        className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-ink-10"
      >
        <div className="mb-10">
          <SectionLabel>Participate, no tickets sold</SectionLabel>
          <h2 className="font-display font-bold text-[30px] sm:text-[42px] leading-[1.06] tracking-[-0.03em] text-ink">
            Choose how you join THE BOND
          </h2>
          <p className="mt-2 text-[15px] text-ink-60 max-w-xl">
            Admission is completely free. Reserve your seat, apply for the hackathon, or collaborate
            with Malete Tech Forum.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 border-y border-ink-10 divide-y lg:divide-y-0 lg:divide-x divide-ink-10">
          {PARTICIPATION_PATHWAYS.map((card) => (
            <div
              key={card.id}
              className="py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold text-[20px] text-ink">{card.name}</h3>
                  <span className="font-display font-bold text-[22px] text-bond">
                    {card.price}
                  </span>
                </div>
                <p className="text-[12px] text-ink-60 mt-1">{card.note}</p>
                <p className="text-[14px] text-ink-60 leading-relaxed mt-4">{card.description}</p>

                <ul className="mt-6 space-y-2.5">
                  {card.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-[13px] text-ink-80">
                      <Check className="w-4 h-4 text-bond shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal(card.mode)}
                className={`mt-8 w-full py-2.5 px-4 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer ${
                  card.popular
                    ? 'bg-bond text-white hover:bg-bond-dark'
                    : 'bg-ink text-white hover:bg-bond'
                }`}
              >
                {card.cta}
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
