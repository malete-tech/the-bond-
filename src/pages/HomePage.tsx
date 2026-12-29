import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  COMMUNITY_QUOTES,
  FESTIVAL_META,
  VALUE_STATS,
} from '../data/festivalData';
import type { PageRoute } from '../lib/router';
import type { ModalMode } from '../types/festival';
import {
  EASE_EXPO,
  ImageMaskReveal,
  ParallaxFrame,
  Reveal,
  RevealItem,
  RevealStagger,
} from '../components/MotionPrimitives';
import { PartnersSection } from '../components/PartnersSection';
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
  const [quoteDir, setQuoteDir] = useState(1);
  const currentQuote = COMMUNITY_QUOTES[quoteIdx];

  return (
    <>
      {/* Calm Open-Canvas Hero */}
      <section className="px-5 sm:px-8 lg:px-12 pt-12 pb-12 sm:pt-16 sm:pb-16">
        <div className="max-w-3xl">
          <Reveal immediate y={26} duration={0.62}>
            <h2 className="font-display font-bold text-[36px] sm:text-[52px] xl:text-[62px] leading-[1.03] tracking-[-0.035em] text-ink">
              Celebrating our people, our journey, and our collective impact.
            </h2>
          </Reveal>
          <Reveal immediate delay={0.09} y={20}>
            <p className="mt-5 text-[16px] sm:text-[18px] text-ink-60 leading-relaxed max-w-2xl">
              A two-day technology, innovation, and community festival organised by{' '}
              <strong className="text-ink font-medium">{FESTIVAL_META.organiser}</strong> at Kwara
              State University, Malete. Free to attend. No tickets sold.
            </p>
          </Reveal>

          <Reveal immediate delay={0.16} y={16} className="mt-7 flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenModal('register')}
              className="px-5 py-2.5 rounded-lg bg-bond text-white font-semibold text-[14px] hover:bg-bond-dark transition-colors cursor-pointer"
            >
              Reserve free spot
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('agenda')}
              className="px-4 py-2.5 rounded-lg border border-ink-15 text-ink font-medium text-[14px] hover:bg-ink/5 transition-colors cursor-pointer"
            >
              View agenda
            </motion.button>
          </Reveal>
        </div>

        {/* Critical Hero Photography */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-4">
          <ImageMaskReveal immediate delay={0.2} className="md:col-span-8">
            <ParallaxFrame
              offset={12}
              className="aspect-[16/10] w-full rounded-lg border border-ink-10"
            >
              <img
                src="/photos/_MG_9833-800.jpg"
                srcSet="/photos/_MG_9833-800.jpg 800w, /photos/_MG_9833-1400.jpg 1400w"
                sizes="(max-width: 768px) 100vw, 66vw"
                alt="KWASU students collaborating around a laptop during Edition 01"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
              />
            </ParallaxFrame>
          </ImageMaskReveal>
          <ImageMaskReveal immediate delay={0.28} className="md:col-span-4">
            <ParallaxFrame
              offset={16}
              className="aspect-[4/3] md:aspect-auto md:h-full w-full rounded-lg border border-ink-10"
            >
              <img
                src="/photos/_MG_9846-800.jpg"
                srcSet="/photos/_MG_9846-800.jpg 800w, /photos/_MG_9846-1400.jpg 1400w"
                sizes="(max-width: 768px) 100vw, 33vw"
                alt="Attendees smiling and reviewing work together at the festival desk"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
              />
            </ParallaxFrame>
          </ImageMaskReveal>
        </div>
      </section>

      <TickerMarquee />

      {/* Centered Date Block matching reference */}
      <section
        id="timer"
        className="px-5 sm:px-8 lg:px-12 py-20 sm:py-24 border-b border-ink-10 text-center"
      >
        <Reveal>
          <motion.button
            type="button"
            whileHover={{ x: 2 }}
            onClick={() => onOpenModal('notify')}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-bond hover:underline mb-6 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Save the date ›</span>
          </motion.button>
        </Reveal>

        <RevealStagger stagger={0.07} className="flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 bg-ink text-white px-2.5 py-2 sm:px-4 sm:py-3 rounded-xl font-display font-bold text-[22px] sm:text-[36px] xl:text-[42px] leading-none tracking-[-0.03em] max-w-full">
            <RevealItem y={12}>
              <span className="inline-block px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-lg bg-white/8">
                2027
              </span>
            </RevealItem>
            <RevealItem y={12}>
              <span className="inline-block px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-lg bg-white/8">
                APR 23 &amp; 24
              </span>
            </RevealItem>
            <span className="text-mint text-[18px] sm:text-[28px]">·</span>
            <RevealItem y={12}>
              <span className="inline-block px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-lg bg-white/8">
                KWASU
              </span>
            </RevealItem>
          </div>
        </RevealStagger>

        <Reveal delay={0.14}>
          <p className="mt-6 text-[14px] sm:text-[15px] text-ink-60 max-w-md mx-auto leading-relaxed">
            Two days at Kwara State University, Malete, on {FESTIVAL_META.dates}. Venue details to
            follow.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('participate')}
              className="px-5 py-2.5 rounded-lg bg-ink text-white text-[13px] font-semibold hover:bg-bond transition-colors cursor-pointer"
            >
              View location
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenModal('notify')}
              className="px-5 py-2.5 rounded-lg border border-ink-15 text-ink text-[13px] font-medium hover:bg-ink/5 transition-colors cursor-pointer"
            >
              Notify me
            </motion.button>
          </div>
        </Reveal>
      </section>

      {/* Brief About Overview + Key Stats */}
      <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-20 border-b border-ink-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display font-bold text-[28px] sm:text-[36px] leading-[1.1] tracking-[-0.03em] text-ink">
              {FESTIVAL_META.positioning}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 text-[15px] text-ink-60 leading-relaxed space-y-4">
            <p>
              Day One (<strong className="text-ink font-medium">The Foundation</strong>) marks MTF’s
              anniversary, magazine launch, exhibition, and Board of Trustees inauguration.
            </p>
            <p>
              Day Two (<strong className="text-ink font-medium">The Celebration</strong>) brings
              panels, tech games, showcases, and THE BOND Hackathon finals, with no keynote
              lectures.
            </p>
          </Reveal>
        </div>

        <RevealStagger
          stagger={0.07}
          className="grid grid-cols-2 lg:grid-cols-4 border-t border-ink-10 mt-12 pt-8 gap-y-6 gap-x-6"
        >
          {VALUE_STATS.map((stat) => (
            <RevealItem key={stat.label}>
              <p className="font-display font-bold text-[32px] sm:text-[38px] leading-none tracking-[-0.03em] text-bond">
                {stat.value}
              </p>
              <p className="text-[14px] font-semibold text-ink mt-2">{stat.label}</p>
              <p className="text-[12px] text-ink-60 mt-0.5">{stat.sub}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* Clean Directory Linking to Dedicated Pages */}
      <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-20 border-b border-ink-10">
        <Reveal>
          <h2 className="font-display font-bold text-[24px] sm:text-[28px] tracking-[-0.025em] text-ink mb-6">
            Explore the festival
          </h2>
        </Reveal>
        <RevealStagger stagger={0.06} className="divide-y divide-ink-10 border-y border-ink-10">
          {EXPLORE_PAGES.map((item) => (
            <RevealItem key={item.route} y={14}>
              <motion.button
                type="button"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.995 }}
                transition={{ duration: 0.2, ease: EASE_EXPO }}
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
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </motion.button>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      <PartnersSection onOpenModal={onOpenModal} />

      {/* Statement Quote Band */}
      <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-20 bg-ink text-canvas overflow-hidden">
        <div className="flex items-center justify-between gap-4 mb-6">
          <p className="text-[13px] font-medium text-mint">THE BOND statement</p>
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              aria-label="Previous statement"
              onClick={() => {
                setQuoteDir(-1);
                setQuoteIdx((i) => (i - 1 + COMMUNITY_QUOTES.length) % COMMUNITY_QUOTES.length);
              }}
              className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              aria-label="Next statement"
              onClick={() => {
                setQuoteDir(1);
                setQuoteIdx((i) => (i + 1) % COMMUNITY_QUOTES.length);
              }}
              className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={quoteIdx}
            initial={{ opacity: 0, x: quoteDir * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: quoteDir * -24 }}
            transition={{ duration: 0.32, ease: EASE_EXPO }}
            className="max-w-3xl"
          >
            <p className="font-display font-semibold text-[22px] sm:text-[28px] leading-[1.25] tracking-[-0.02em] text-white">
              {currentQuote.quote}
            </p>
            <footer className="mt-5 text-[13px] text-canvas/70">
              <strong className="text-white font-medium">{currentQuote.author}</strong>,{' '}
              {currentQuote.role}
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </section>
    </>
  );
}
