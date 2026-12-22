import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  NFC_PRODUCTS,
  type PageRoute,
} from '../data/siteData';
import { NfcMockup3D } from '../components/NfcMockup3D';
import { HairlineSweep, MaskedReveal } from '../components/MotionPrimitives';

interface NfcProductsPageProps {
  onOpenProduct: (productId: string) => void;
  onNavigate: (page: PageRoute) => void;
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
};

export function NfcProductsPage({
  onOpenProduct,
  onNavigate,
}: NfcProductsPageProps) {
  const scrollToProduct = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FF6B00] uppercase">
            Flagship Hardware &amp; Contactless Experiences
          </p>
          <h1 className="font-display text-[clamp(2.2rem,4.5vw,4rem)] font-bold tracking-[-0.03em] leading-[1.05] text-white">
            <MaskedReveal delay={0.08}>
              <span>NFC PRODUCTS</span>
            </MaskedReveal>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg leading-relaxed text-[#A3A3A3]"
          >
            Custom-branded NFC cards, acrylic stands, digital business profiles,
            QR menus, and bespoke contactless integrations engineered for effortless
            customer interaction. Every quote is tailored directly to your business.
          </motion.p>
        </div>

        {/* Interactive Anchor Jump Bar */}
        <HairlineSweep className="mt-10" />
        <div className="flex flex-wrap items-center gap-2 py-4">
          {NFC_PRODUCTS.map((product, idx) => (
            <motion.button
              key={product.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 + idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -2 }}
              onClick={() => scrollToProduct(product.id)}
              className="rounded-lg border border-white/10 bg-[#0D0D0D] px-3.5 py-2 text-xs font-medium text-[#A3A3A3] transition-colors hover:border-[#FF6B00] hover:text-white cursor-pointer whitespace-nowrap"
            >
              <span className="mr-1.5 text-[#FF6B00] tabular-nums">
                {product.index}
              </span>
              {product.shortTitle}
            </motion.button>
          ))}
        </div>
        <HairlineSweep />
      </section>

      {/* Dedicated Showcase Rows for All 5 NFC Products */}
      <section className="mx-auto mt-16 max-w-7xl space-y-16 px-5 sm:px-8 lg:px-10">
        {NFC_PRODUCTS.map((product, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <motion.article
              id={product.id}
              key={product.id}
              {...fadeUp}
              className="scroll-mt-28 grid overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0B] lg:grid-cols-12 items-stretch"
            >
              {/* 3D Product Stage */}
              <div
                onClick={() => onOpenProduct(product.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProduct(product.id);
                  }
                }}
                aria-label={`Open full details for ${product.title}`}
                className={`relative flex min-h-[340px] sm:min-h-[400px] items-center justify-center overflow-hidden bg-[#070707] px-4 py-10 lg:col-span-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B00] ${
                  isEven
                    ? 'lg:order-2 lg:border-l border-b lg:border-b-0 border-white/10'
                    : 'lg:border-r border-b lg:border-b-0 border-white/10'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="hairline-grid pointer-events-none absolute inset-0 opacity-40"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,107,0,0.11)_0%,rgba(7,7,7,0)_66%)]"
                />
                <NfcMockup3D
                  variant={product.mockupVariant}
                  size="standard"
                  className="relative z-10 w-full"
                />
              </div>

              {/* Product Content */}
              <div
                className={`flex flex-col justify-between gap-8 p-7 sm:p-10 lg:col-span-6 ${
                  isEven ? 'lg:order-1' : ''
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center gap-2.5 text-xs text-[#A3A3A3]">
                    <span className="font-semibold text-[#FF6B00] tabular-nums">
                      {product.index}
                    </span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span>{product.category}</span>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                      {product.title}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#A3A3A3]">
                      {product.description}
                    </p>
                  </div>

                  <div className="grid gap-6 pt-2 sm:grid-cols-2">
                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
                        Key Benefits
                      </h3>
                      <ul className="space-y-2">
                        {product.benefits.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#A3A3A3]"
                          >
                            <Check
                              className="mt-1 h-3.5 w-3.5 shrink-0 text-[#FF6B00]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
                        Features
                      </h3>
                      <ul className="space-y-2">
                        {product.features.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#A3A3A3]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/60"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product.id)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#FF7E24] cursor-pointer whitespace-nowrap"
                  >
                    Open Full Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(product.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Get a Quote
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* NFC + QR Dual Reliability Strip */}
      <section className="mx-auto mt-24 max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          {...fadeUp}
          className="border-t border-white/10 pt-14 grid gap-10 md:grid-cols-3"
        >
          <div className="space-y-2">
            <p className="font-display text-lg font-semibold text-white">
              01. Instant NFC Tap
            </p>
            <p className="text-sm leading-relaxed text-[#A3A3A3]">
              Customers hold the back of their smartphone near the card or stand
              to open your destination directly with no app download.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-display text-lg font-semibold text-white">
              02. Built-In QR Backup
            </p>
            <p className="text-sm leading-relaxed text-[#A3A3A3]">
              Every review card, stand, and digital identity piece supports QR
              scanning so visitors using any camera phone connect effortlessly.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-display text-lg font-semibold text-white">
              03. Tailored Quotes
            </p>
            <p className="text-sm leading-relaxed text-[#A3A3A3]">
              Hardware designs and quantities are customized per business. Reach
              out directly via{' '}
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-[#FF6B00] underline underline-offset-4 hover:text-[#FF7E24] cursor-pointer"
              >
                our contact page
              </button>{' '}
              or WhatsApp for a quote.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
