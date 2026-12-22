import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import {
  NFC_PRODUCTS,
  PAGE_META,
  type PageRoute,
} from './data/siteData';
import { AmbientLight } from './components/AmbientLight';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LogoIntro } from './components/LogoIntro';
import { NfcDetailDrawer } from './components/NfcDetailDrawer';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NfcProductsPage } from './pages/NfcProductsPage';
import { ServicesPage } from './pages/ServicesPage';

const INTRO_STORAGE_KEY = 'thm_intro_seen_v1';

const ROUTE_TO_HASH: Record<PageRoute, string> = {
  home: '#/',
  about: '#/about',
  services: '#/services',
  'nfc-products': '#/nfc-products',
  contact: '#/contact',
};

function parseRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (raw === 'about') return 'about';
  if (raw === 'services') return 'services';
  if (raw === 'nfc-products' || raw === 'nfc') return 'nfc-products';
  if (raw === 'contact') return 'contact';
  return 'home';
}

function shouldShowIntroInitially(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(shouldShowIntroInitially);
  const [activePage, setActivePage] = useState<PageRoute>(parseRouteFromHash);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );

  // Sync page route when user uses browser back/forward
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update document title & description per active route
  useEffect(() => {
    const meta = PAGE_META[activePage];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [activePage]);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors in private contexts
    }
    setShowIntro(false);
  }, []);

  const handleNavigate = useCallback((page: PageRoute) => {
    setSelectedProductId(null);
    setActivePage(page);
    const nextHash = ROUTE_TO_HASH[page];
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleEnquireViaForm = useCallback(
    (serviceOption: string) => {
      setPreselectedService(serviceOption);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  const selectedProduct = selectedProductId
    ? NFC_PRODUCTS.find((p) => p.id === selectedProductId) ?? null
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-white flex flex-col">
        {/* Subtle desktop cursor ambient light */}
        <AmbientLight />

        {/* Once-per-session cinematic THM logo reveal */}
        <AnimatePresence>
          {showIntro && <LogoIntro onComplete={handleIntroComplete} />}
        </AnimatePresence>

        {/* Persistent Navigation Bar */}
        <Header activePage={activePage} onNavigate={handleNavigate} />

        {/* Main Page Content with Cinematic Route Transitions */}
        <main className="relative z-10 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {activePage === 'home' && (
                <HomePage
                  onNavigate={handleNavigate}
                  onOpenProduct={(id) => setSelectedProductId(id)}
                />
              )}
              {activePage === 'about' && (
                <AboutPage onNavigate={handleNavigate} />
              )}
              {activePage === 'services' && (
                <ServicesPage
                  onNavigate={handleNavigate}
                  onEnquireViaForm={handleEnquireViaForm}
                  onOpenProduct={(id) => setSelectedProductId(id)}
                />
              )}
              {activePage === 'nfc-products' && (
                <NfcProductsPage
                  onOpenProduct={(id) => setSelectedProductId(id)}
                  onNavigate={handleNavigate}
                />
              )}
              {activePage === 'contact' && (
                <ContactPage initialService={preselectedService} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Quiet Dark Footer */}
        <Footer onNavigate={handleNavigate} />

        {/* Floating WhatsApp CTA on every page */}
        <FloatingWhatsApp />

        {/* Full-Page NFC Product Detail Drawer */}
        <NfcDetailDrawer
          product={selectedProduct}
          onClose={() => setSelectedProductId(null)}
          onSelectProduct={(id) => setSelectedProductId(id)}
          onEnquireViaForm={handleEnquireViaForm}
        />
      </div>
    </MotionConfig>
  );
}
