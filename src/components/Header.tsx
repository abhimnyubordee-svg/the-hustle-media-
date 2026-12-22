import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import {
  BRAND,
  buildWhatsAppUrl,
  NAV_ITEMS,
  type PageRoute,
} from '../data/siteData';
import { BrandMark } from './BrandMark';
import { ScrollProgressRail } from './MotionPrimitives';

interface HeaderProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const whatsappHref = buildWhatsAppUrl(
    'Hello THE HUSTLE MEDIA, I would like to discuss a project for my business.'
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#050505]/92 backdrop-blur-md border-b border-white/10'
            : 'bg-[#050505]/70 backdrop-blur-sm border-b border-white/[0.06]'
        }`}
      >
        {/* Strict 3-Zone Top Bar Contract */}
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
          {/* Zone 1: Original THM Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            aria-label="Go to THE HUSTLE MEDIA Home"
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6B00] cursor-pointer"
          >
            <BrandMark priority className="h-9 sm:h-11 w-auto" />
          </button>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B00] ${
                    isActive ? 'text-white' : 'text-[#A3A3A3] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#FF6B00]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-[#FF7E24] focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#FF6B00] focus-visible:outline-2 focus-visible:outline-[#FF6B00] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <ScrollProgressRail />
      </header>

      {/* Full-Screen Editorial Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-[#050505] px-6 py-5 md:hidden"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <button
                type="button"
                onClick={() => handleLinkClick('home')}
                aria-label="Go to THE HUSTLE MEDIA Home"
                className="flex items-center cursor-pointer"
              >
                <BrandMark priority className="h-9 w-auto" />
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="mt-10 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activePage === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 * idx,
                      duration: 0.3,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex items-center justify-between border-b border-white/10 py-4 text-left cursor-pointer ${
                      isActive ? 'text-[#FF6B00]' : 'text-white'
                    }`}
                  >
                    <span className="font-display text-3xl font-semibold tracking-tight">
                      {item.label}
                    </span>
                    <span className="text-xs font-medium text-[#A3A3A3] tabular-nums">
                      0{idx + 1}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="mt-auto space-y-4 pt-8">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#FF7E24]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp ({BRAND.whatsappDisplay})
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="text-center text-xs text-[#A3A3A3]">{BRAND.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
