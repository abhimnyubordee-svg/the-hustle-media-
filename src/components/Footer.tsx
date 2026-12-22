import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import {
  BRAND,
  buildWhatsAppUrl,
  NAV_ITEMS,
  type PageRoute,
} from '../data/siteData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    'Hello THE HUSTLE MEDIA, I would like to connect with your team.'
  );

  return (
    <footer className="border-t border-white/10 bg-[#000000]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          {/* Brand block */}
          <div className="lg:col-span-6 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Back to THE HUSTLE MEDIA Home"
              className="inline-flex cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
            >
              <BrandMark className="h-14 sm:h-16 w-auto" />
            </button>
            <p className="font-display text-sm sm:text-base font-semibold tracking-wider text-white">
              {BRAND.name}
            </p>
            <p className="text-xs sm:text-sm tracking-[0.14em] text-[#A3A3A3] uppercase max-w-md">
              {BRAND.tagline}
            </p>
          </div>

          {/* Location & WhatsApp (no email address per brief) */}
          <div className="lg:col-span-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:justify-end lg:gap-12">
            <div className="space-y-1.5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#A3A3A3] uppercase">
                Location
              </p>
              <p className="flex items-center gap-2 text-sm text-white">
                <MapPin className="h-4 w-4 text-[#FF6B00] shrink-0" aria-hidden="true" />
                {BRAND.location}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#A3A3A3] uppercase">
                WhatsApp
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#FF6B00] tabular-nums"
              >
                <MessageCircle className="h-4 w-4 text-[#FF6B00] shrink-0" aria-hidden="true" />
                {BRAND.whatsappDisplay}
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#A3A3A3] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF6B00]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Navigation links bar */}
        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#A3A3A3]"
          >
            {NAV_ITEMS.map((item, idx) => (
              <span key={item.id} className="inline-flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="transition-colors hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
                >
                  {item.label}
                </button>
                {idx < NAV_ITEMS.length - 1 && (
                  <span aria-hidden="true" className="text-white/20">
                    |
                  </span>
                )}
              </span>
            ))}
          </nav>

          <p className="text-xs text-[#A3A3A3]">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
