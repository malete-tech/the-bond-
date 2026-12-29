import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PARTNER_LOGOS } from '../data/festivalData';
import type { ModalMode } from '../types/festival';
import { EASE_EXPO, Reveal, RevealStagger } from './MotionPrimitives';

interface PartnersSectionProps {
  onOpenModal: (mode: ModalMode) => void;
}

export function PartnersSection({ onOpenModal }: PartnersSectionProps) {
  return (
    <section
      aria-labelledby="partners-heading"
      className="px-5 sm:px-8 lg:px-12 py-12 sm:py-16 border-b border-ink-10"
    >
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-10">
        <div className="max-w-xl">
          <h2
            id="partners-heading"
            className="font-display font-bold text-[24px] sm:text-[28px] tracking-[-0.025em] text-ink"
          >
            Partners and supporters
          </h2>
          <p className="mt-1.5 text-[14px] sm:text-[15px] text-ink-60 leading-relaxed">
            Organisations, innovation hubs, and community partners building alongside Malete Tech
            Forum across the KWASU ecosystem.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onOpenModal('partner')}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-bond hover:text-bond-dark transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <span>Become a 2027 partner</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      </Reveal>

      {/* Free-form, open logo cloud: compact on mobile, balanced optical weight across all 15 marks */}
      <RevealStagger stagger={0.03}>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-5 sm:gap-x-10 sm:gap-y-7 py-2">
          {PARTNER_LOGOS.map((partner) => {
            const ratio = partner.width / partner.height;
            const sizeClass =
              ratio >= 4
                ? 'h-5 sm:h-7 max-w-[140px] sm:max-w-[180px]'
                : ratio >= 1.8
                  ? 'h-7 sm:h-9 max-w-[116px] sm:max-w-[148px]'
                  : 'h-10 sm:h-12 max-w-[84px] sm:max-w-[104px]';

            return (
              <motion.li
                key={partner.name}
                variants={{
                  hidden: { opacity: 0, y: 12, scale: 0.96 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.42, ease: EASE_EXPO },
                  },
                }}
                whileHover={{ scale: 1.07 }}
                transition={{ duration: 0.2, ease: EASE_EXPO }}
                className="flex items-center justify-center"
              >
                <img
                  src={partner.src}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  loading="lazy"
                  decoding="async"
                  className={`w-auto object-contain mix-blend-multiply ${sizeClass}`}
                />
              </motion.li>
            );
          })}
        </ul>
      </RevealStagger>
    </section>
  );
}
