import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { RegistrationModal } from './components/RegistrationModal';
import { SplitHeroPass } from './components/SplitHeroPass';
import { FIRST_EDITION_GALLERY } from './data/festivalData';
import { parseRoute, ROUTE_PATHS, type PageRoute } from './lib/router';
import { AgendaPage } from './pages/AgendaPage';
import { ExhibitionPage } from './pages/ExhibitionPage';
import { GalleryPage } from './pages/GalleryPage';
import { HackathonPage } from './pages/HackathonPage';
import { HomePage } from './pages/HomePage';
import { ParticipatePage } from './pages/ParticipatePage';
import type { ModalMode } from './types/festival';

export function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRoute(window.location.hash));
  const [modalMode, setModalMode] = useState<ModalMode | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: PageRoute) => {
    setRoute(next);
    window.location.hash = ROUTE_PATHS[next];
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevPhoto = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + FIRST_EDITION_GALLERY.length) % FIRST_EDITION_GALLERY.length,
    );
  };

  const handleNextPhoto = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % FIRST_EDITION_GALLERY.length);
  };

  return (
    <div id="top" className="min-h-screen w-full overflow-x-clip bg-canvas text-ink">
      {/* Left Fixed Full-Height Emerald Brand Panel (desktop only) */}
      <div className="hidden lg:block lg:fixed lg:inset-y-0 lg:left-0 lg:w-[320px] xl:w-[380px] 2xl:w-[420px] z-30">
        <SplitHeroPass
          onOpenModal={setModalMode}
          onNavigate={navigate}
          onOpenGallery={() => setLightboxIndex(0)}
        />
      </div>

      {/* Right Freeform Open Canvas Column, exact viewport remainder */}
      <div className="w-full min-w-0 lg:ml-[320px] xl:ml-[380px] 2xl:ml-[420px] lg:w-[calc(100%-320px)] xl:w-[calc(100%-380px)] 2xl:w-[calc(100%-420px)] overflow-x-clip">
        <Navbar
          activeRoute={route}
          onNavigate={navigate}
          onOpenModal={setModalMode}
        />

        <main className="w-full min-w-0">
          {route === 'home' && (
            <HomePage onNavigate={navigate} onOpenModal={setModalMode} />
          )}
          {route === 'hackathon' && (
            <HackathonPage onOpenModal={setModalMode} />
          )}
          {route === 'agenda' && (
            <AgendaPage onOpenModal={setModalMode} />
          )}
          {route === 'exhibition' && (
            <ExhibitionPage onOpenModal={setModalMode} />
          )}
          {route === 'gallery' && (
            <GalleryPage onSelectPhoto={setLightboxIndex} />
          )}
          {route === 'participate' && (
            <ParticipatePage onOpenModal={setModalMode} />
          )}

          <Footer onNavigate={navigate} onOpenModal={setModalMode} />
        </main>
      </div>

      {/* Global Photo Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[70] bg-ink/90 p-4 sm:p-8 flex items-center justify-center"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Edition 01 photo viewer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-surface rounded-lg overflow-hidden border border-ink-10"
          >
            <button
              type="button"
              aria-label="Close photo viewer"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-lg bg-ink text-white flex items-center justify-center hover:bg-bond transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative bg-ink flex items-center justify-center max-h-[75vh]">
              <img
                src={FIRST_EDITION_GALLERY[lightboxIndex].src}
                alt={FIRST_EDITION_GALLERY[lightboxIndex].alt}
                className="max-h-[75vh] w-full object-contain"
              />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={handlePrevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-surface text-ink flex items-center justify-center hover:bg-mint-soft transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={handleNextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-surface text-ink flex items-center justify-center hover:bg-mint-soft transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 py-3.5 flex items-center justify-between gap-4 border-t border-ink-10">
              <p className="text-[13px] text-ink">{FIRST_EDITION_GALLERY[lightboxIndex].caption}</p>
              <span className="font-mono text-[12px] text-ink-60 shrink-0">
                {lightboxIndex + 1} / {FIRST_EDITION_GALLERY.length}
              </span>
            </div>
          </div>
        </div>
      )}

      <RegistrationModal
        mode={modalMode}
        onClose={() => setModalMode(null)}
        onSwitchMode={(next) => setModalMode(next)}
      />
    </div>
  );
}

export default App;
