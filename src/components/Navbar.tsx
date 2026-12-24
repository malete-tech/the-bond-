import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type PageRoute } from '../lib/router';
import type { ModalMode } from '../types/festival';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (mode: ModalMode) => void;
}

export function Navbar({ activeRoute, onNavigate, onOpenModal }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    setOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-ink-10">
      <div className="px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center shrink-0 cursor-pointer"
          aria-label="KWASU Tech Festival home"
        >
          <img
            src="/logo%20with%20text.png"
            alt="KWASU Tech Festival"
            className="h-12 w-32 sm:w-40 object-cover"
          />
        </button>

        {/* Subtle desktop route links */}
        <nav className="hidden xl:flex items-center gap-5" aria-label="Primary">
          {NAV_ITEMS.filter((i) => i.route !== 'home').map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => handleNav(item.route)}
              className={`text-[13px] font-medium transition-colors cursor-pointer ${
                activeRoute === item.route
                  ? 'text-bond font-semibold'
                  : 'text-ink-60 hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenModal('partner')}
            className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 rounded-lg text-[13px] font-medium text-ink hover:bg-ink/5 transition-colors cursor-pointer"
          >
            Partner
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('register')}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-[13px] font-semibold bg-ink text-white hover:bg-bond transition-colors cursor-pointer"
          >
            Register free
          </button>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex xl:hidden items-center justify-center w-9 h-9 rounded-lg border border-ink-15 bg-surface text-ink hover:bg-ink/5 transition-colors cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink-10 bg-canvas px-5 sm:px-8 lg:px-12 py-4 xl:hidden">
          <nav
            className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 divide-y sm:divide-y-0 divide-ink-10"
            aria-label="Mobile"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`flex items-center justify-between text-left text-[15px] py-3 border-b border-ink-10 transition-colors cursor-pointer ${
                  activeRoute === item.route
                    ? 'text-bond font-semibold'
                    : 'text-ink font-medium hover:text-bond'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`text-[12px] ${
                    activeRoute === item.route ? 'text-bond' : 'text-ink-60/60'
                  }`}
                  aria-hidden="true"
                >
                  ›
                </span>
              </button>
            ))}
          </nav>

          <div className="sm:hidden pt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenModal('register');
              }}
              className="flex-1 py-2.5 px-4 rounded-lg bg-bond text-white text-[13px] font-semibold text-center hover:bg-bond-dark transition-colors cursor-pointer"
            >
              Register free
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenModal('partner');
              }}
              className="flex-1 py-2.5 px-4 rounded-lg border border-ink-15 text-ink text-[13px] font-medium text-center hover:bg-ink/5 transition-colors cursor-pointer"
            >
              Partner
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
