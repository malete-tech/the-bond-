import { useState } from 'react';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  COMMUNITY_QUOTES,
  FESTIVAL_META,
  PARTNER_LOGOS,
  VALUE_STATS,
} from '../data/festivalData';
import type { PageRoute } from '../lib/router';
import type { ModalMode } from '../types/festival';
import { TickerMarquee } from '../components/TickerMarquee';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (mode: ModalMode) => void;
}

const EXPLORE_PAGES: {
  route: PageRoute;
  title: string;
}[] = [
  {
    route: 'hackathon',
    title: 'THE BOND Hackathon',
  },
  {
    route: 'agenda',
    title: 'Two-day agenda & panels',
  },
  {
    route: 'gallery',
    title: 'Edition 01 gallery',
  },
  {
    route: 'participate',
    title: 'Location & how to participate',
  },
];

export function HomePage({ onNavigate, onOpenModal }: HomePageProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const currentQuote = COMMUNITY_QUOTES[quoteIdx];

  return (
    <>
      {/* Calm Open-Canvas Hero */}
      <section className="px-5 sm:px-8 lg:px-12 pt-12 pb-12 sm:pt-16 sm:pb-16">
        <div className="max-w-3xl">
          <h2 className="font-display font-bold text-[36px] sm:text-[52px] xl:text-[62px] leading-[1.03] tracking-[-0.035em] text-ink">
            Celebrating our people, our journey, and our collective impact.
          </h2>
          <p className="mt-5 text-[16px] sm:text-[18px] text-ink-60 leading-relaxed max-w-2xl">
            A two-day technology, innovation, and community festival organised by{' '}
            <strong className="text-ink font-medium">{FESTIVAL_META.organiser}</strong> at Kwara
            State University, Malete. Free to attend. No tickets sold.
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
              onClick={() => onNavigate('hackathon')}
              className="px-5 py-2.5 rounded-lg bg-ink text-white font-semibold text-[14px] hover:bg-ink-80 transition-colors cursor-pointer"
            >
              Explore hackathon
            </button>
            <button
              type="button"
              onClick={() => onNavigate('agenda')}
              className="px-4 py-2.5 rounded-lg border border-ink-15 text-ink font-medium text-[14px] hover:bg-ink/5 transition-colors cursor-pointer"
            >
              View agenda
            </button>
          </div>
        </div>

        {/* Critical Hero Photography */}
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

      <TickerMarquee />

      {/* Centered Date Block matching reference */}
      <section
        id="timer"
        className="px-5 sm:px-8 lg:px-12 py-20 sm:py-24 border-b border-ink-10 text-center"
      >
        <button
          type="button"
          onClick={() => onOpenModal('notify')}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-bond hover:underline mb-6 cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Save the date ›</span>
        </button>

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
          Two days at Kwara State University, Malete, on {FESTIVAL_META.dates}. Venue details to
          follow.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('participate')}
            className="px-5 py-2.5 rounded-lg bg-ink text-white text-[13px] font-semibold hover:bg-bond transition-colors cursor-pointer"
          >
            View location
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('notify')}
            className="px-5 py-2.5 rounded-lg border border-ink-15 text-ink text-[13px] font-medium hover:bg-ink/5 transition-colors cursor-pointer"
          >
            Notify me
          </button>
        </div>
      </section>

      {/* Brief About Overview + Key Stats */}
      <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-20 border-b border-ink-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <h2 className="lg:col-span-7 font-display font-bold text-[28px] sm:text-[36px] leading-[1.1] tracking-[-0.03em] text-ink">
            {FESTIVAL_META.positioning}
          </h2>
          <div className="lg:col-span-5 text-[15px] text-ink-60 leading-relaxed space-y-4">
            <p>
              Day One (<strong className="text-ink font-medium">The Foundation</strong>) marks MTF’s
              anniversary, magazine launch, exhibition, and Board of Trustees inauguration.
            </p>
            <p>
              Day Two (<strong className="text-ink font-medium">The Celebration</strong>) brings
              panels, tech games, showcases, and THE BOND Hackathon finals, with no keynote
              lectures.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-ink-10 mt-12 pt-8 gap-y-6 gap-x-6">
          {VALUE_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display font-bold text-[32px] sm:text-[38px] leading-none tracking-[-0.03em] text-bond">
                {stat.value}
              </p>
              <p className="text-[14px] font-semibold text-ink mt-2">{stat.label}</p>
              <p className="text-[12px] text-ink-60 mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clean Directory Linking to Dedicated Pages */}
      <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-20 border-b border-ink-10">
        <h2 className="font-display font-bold text-[24px] sm:text-[28px] tracking-[-0.025em] text-ink mb-6">
          Explore the festival
        </h2>
        <div className="divide-y divide-ink-10 border-y border-ink-10">
          {EXPLORE_PAGES.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="w-full py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left group cursor-pointer"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display font-bold text-[20px] sm:text-[22px] text-ink group-hover:text-bond transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink group-hover:text-bond shrink-0">
                Open page
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="partners-heading"
        className="px-5 sm:px-8 lg:px-12 py-8 sm:py-10 border-b border-ink-10 bg-bond-10"
      >
        <div className="mb-4">
          <h2
            id="partners-heading"
            className="font-display font-bold text-[24px] sm:text-[28px] tracking-[-0.025em] text-ink"
          >
            Partners and supporters
          </h2>
          <p className="mt-2 text-[14px] text-ink-60">
            A selection of organisations and community partners from our wider technology ecosystem.
          </p>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-3">
          {PARTNER_LOGOS.map((partner) => (
            <li
              key={partner.name}
              className="group flex min-h-16 sm:min-h-[72px] items-center justify-center rounded-lg border border-ink-10 bg-surface px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-bond/25 hover:shadow-sm"
            >
              <img
                src={partner.src}
                alt={partner.name}
                loading="lazy"
                className={`h-8 sm:h-9 w-full max-w-[150px] ${
                  partner.fit === 'cover' ? 'object-cover' : 'object-contain'
                } transition-transform duration-200 group-hover:scale-105`}
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Statement Quote Band */}
      <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-20 bg-ink text-canvas">
        <div className="flex items-center justify-between gap-4 mb-6">
          <p className="text-[13px] font-medium text-mint">THE BOND statement</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous statement"
              onClick={() =>
                setQuoteIdx((i) => (i - 1 + COMMUNITY_QUOTES.length) % COMMUNITY_QUOTES.length)
              }
              className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next statement"
              onClick={() => setQuoteIdx((i) => (i + 1) % COMMUNITY_QUOTES.length)}
              className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <blockquote className="max-w-3xl">
          <p className="font-display font-semibold text-[22px] sm:text-[28px] leading-[1.25] tracking-[-0.02em] text-white">
            {currentQuote.quote}
          </p>
          <footer className="mt-5 text-[13px] text-canvas/70">
            <strong className="text-white font-medium">{currentQuote.author}</strong>,{' '}
            {currentQuote.role}
          </footer>
        </blockquote>
      </section>
    </>
  );
}
