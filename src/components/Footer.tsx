import { ArrowUp } from 'lucide-react';
import { FESTIVAL_META } from '../data/festivalData';
import { NAV_ITEMS, type PageRoute } from '../lib/router';
import type { ModalMode } from '../types/festival';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (mode: ModalMode) => void;
}

export function Footer({ onNavigate, onOpenModal }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-6 border-b border-ink-10">
        <div className="md:col-span-5 space-y-2">
          <img
            src="/logo%20with%20text.png"
            alt="KWASU Tech Festival"
            className="h-12 w-40 object-cover"
          />
          <p className="text-[13px] text-ink-60 max-w-xs leading-snug">
            {FESTIVAL_META.name} {FESTIVAL_META.year}: {FESTIVAL_META.theme} ·{' '}
            {FESTIVAL_META.organiser}
          </p>
        </div>

        {/* Side-by-side 2-column grid even on mobile for compact height */}
        <div className="md:col-span-7 grid grid-cols-2 gap-6">
          <div>
            <p className="text-[12px] font-semibold text-ink mb-2">Pages</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-[13px] text-ink-60">
              {NAV_ITEMS.map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="hover:text-bond cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-semibold text-ink mb-2">Participate</p>
            <ul className="space-y-1 text-[13px] text-ink-60">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('register')}
                  className="hover:text-bond cursor-pointer"
                >
                  Free RSVP
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('hackathon')}
                  className="hover:text-bond cursor-pointer"
                >
                  Hackathon
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('partner')}
                  className="hover:text-bond cursor-pointer"
                >
                  Partner / Exhibit
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${FESTIVAL_META.email}`}
                  className="hover:text-bond break-all"
                >
                  {FESTIVAL_META.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="pt-4 flex items-center justify-between gap-3 text-[12px] text-ink-60">
        <span>© 2027 MTF · KWASU, Malete</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1 text-ink font-medium hover:text-bond transition-colors shrink-0 cursor-pointer"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
