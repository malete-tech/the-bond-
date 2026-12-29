import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Footer } from './components/Footer';
import { EASE_EXPO, ScrollProgressBar } from './components/MotionPrimitives';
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
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen w-full overflow-x-clip bg-canvas text-ink">
        <ScrollProgressBar />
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
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_EXPO }}
            >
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
            </motion.div>
          </AnimatePresence>

          <Footer onNavigate={navigate} onOpenModal={setModalMode} />
        </main>
      </div>

      {/* Global Photo Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-ink/90 p-4 sm:p-8 flex items-center justify-center"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Edition 01 photo viewer"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.24, ease: EASE_EXPO }}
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

              <div className="relative bg-ink flex items-center justify-center max-h-[75vh] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={FIRST_EDITION_GALLERY[lightboxIndex].src}
                    src={FIRST_EDITION_GALLERY[lightboxIndex].src}
                    alt={FIRST_EDITION_GALLERY[lightboxIndex].alt}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE_EXPO }}
                    className="max-h-[75vh] w-full object-contain"
                  />
                </AnimatePresence>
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

              <div className="px-5 py-3 flex items-center justify-end border-t border-ink-10">
                <span className="font-mono text-[12px] text-ink-60">
                  {lightboxIndex + 1} / {FIRST_EDITION_GALLERY.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <RegistrationModal
        mode={modalMode}
        onClose={() => setModalMode(null)}
        onSwitchMode={(next) => setModalMode(next)}
      />
      </div>
    </MotionConfig>
  );
}

export default App;
