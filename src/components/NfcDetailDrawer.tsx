import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  NFC_PRODUCTS,
  type NfcProduct,
} from '../data/siteData';
import { NfcMockup3D } from './NfcMockup3D';

interface NfcDetailDrawerProps {
  product: NfcProduct | null;
  onClose: () => void;
  onSelectProduct: (productId: string) => void;
  onEnquireViaForm: (serviceOption: string) => void;
}

export function NfcDetailDrawer({
  product,
  onClose,
  onSelectProduct,
  onEnquireViaForm,
}: NfcDetailDrawerProps) {
  const [flipped, setFlipped] = useState(false);
  const [accentFinish, setAccentFinish] = useState<'obsidian' | 'orange-rim'>('obsidian');

  // Reset flip face & finish whenever active product changes
  useEffect(() => {
    setFlipped(false);
    setAccentFinish('obsidian');
  }, [product?.id]);

  // Lock background scroll and listen for Escape key
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  const currentIdx = product
    ? NFC_PRODUCTS.findIndex((item) => item.id === product.id)
    : -1;
  const prevProduct =
    currentIdx >= 0
      ? NFC_PRODUCTS[(currentIdx - 1 + NFC_PRODUCTS.length) % NFC_PRODUCTS.length]
      : null;
  const nextProduct =
    currentIdx >= 0 ? NFC_PRODUCTS[(currentIdx + 1) % NFC_PRODUCTS.length] : null;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="nfc-drawer-title"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-[#050505] overflow-hidden"
        >
          {/* Sticky Drawer Top Chrome */}
          <div className="flex h-16 sm:h-20 shrink-0 items-center justify-between border-b border-white/10 bg-[#050505]/95 px-5 sm:px-8 lg:px-10 backdrop-blur-md">
            <div className="flex items-center gap-3 text-xs text-[#A3A3A3] min-w-0">
              <span className="font-semibold text-[#FF6B00] tabular-nums shrink-0">
                {product.index} / 0{NFC_PRODUCTS.length}
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="truncate">{product.category}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {prevProduct && (
                <button
                  type="button"
                  onClick={() => onSelectProduct(prevProduct.id)}
                  aria-label={`Previous product: ${prevProduct.title}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              )}
              {nextProduct && (
                <button
                  type="button"
                  onClick={() => onSelectProduct(nextProduct.id)}
                  aria-label={`Next product: ${nextProduct.title}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product detail drawer"
                className="ml-2 inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 text-sm font-medium text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] cursor-pointer whitespace-nowrap"
              >
                <X className="h-4 w-4" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

          {/* Scrollable Full-Page Editorial Body */}
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 overflow-y-auto"
          >
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-16">
              {/* Left Column: Interactive 3D Hardware Stage */}
              <div className="lg:col-span-6 lg:sticky lg:top-8 lg:self-start">
                <div className="relative flex min-h-[390px] sm:min-h-[460px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0B] px-4 py-12">
                  <div
                    aria-hidden="true"
                    className="hairline-grid pointer-events-none absolute inset-0 opacity-45"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,107,0,0.12)_0%,rgba(5,5,5,0)_65%)]"
                  />

                  <NfcMockup3D
                    variant={product.mockupVariant}
                    size="drawer"
                    accentFinish={accentFinish}
                    flipped={flipped}
                    onToggleFlip={
                      product.supportsFlip
                        ? () => setFlipped((prev) => !prev)
                        : undefined
                    }
                    className="relative z-10 w-full py-6"
                  />
                </div>
                {product.supportsFlip && (
                  <div className="mt-4 flex items-center justify-center gap-2">
                    <span className="mr-1 text-xs text-[#A3A3A3]">Edge Finish:</span>
                    <button
                      type="button"
                      onClick={() => setAccentFinish('obsidian')}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        accentFinish === 'obsidian'
                          ? 'bg-white text-black'
                          : 'border border-white/15 bg-[#0D0D0D] text-[#A3A3A3] hover:text-white'
                      }`}
                    >
                      Obsidian Matte
                    </button>
                    <button
                      type="button"
                      onClick={() => setAccentFinish('orange-rim')}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        accentFinish === 'orange-rim'
                          ? 'bg-[#FF6B00] text-black'
                          : 'border border-white/15 bg-[#0D0D0D] text-[#A3A3A3] hover:text-white'
                      }`}
                    >
                      Orange Rim
                    </button>
                  </div>
                )}
                <p className="mt-3 text-center text-xs text-[#A3A3A3]">
                  {product.mockupVariant === 'qr-menu'
                    ? 'Move cursor or drag to tilt · Tap menu categories inside the phone preview'
                    : product.supportsFlip
                      ? 'Move cursor or drag to inspect in 3D · Use flip control to inspect rear QR backup'
                      : 'Move cursor or drag to inspect the hardware concept in 3D'}
                </p>
              </div>

              {/* Right Column: Product Editorial Details */}
              <div className="lg:col-span-6 space-y-10 pb-10">
                <div className="space-y-4">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#FF6B00] uppercase">
                    {product.category}
                  </p>
                  <h2
                    id="nfc-drawer-title"
                    className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]"
                  >
                    {product.title}
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed text-[#A3A3A3]">
                    {product.description}
                  </p>
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center border-y border-white/10 py-6">
                  <a
                    href={buildWhatsAppUrl(product.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#FF7E24] focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Get a Quote on WhatsApp
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onEnquireViaForm(product.serviceOption);
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-transparent px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] cursor-pointer whitespace-nowrap"
                  >
                    Request via Form
                  </button>
                </div>

                {/* How It Works */}
                <div className="space-y-5">
                  <h3 className="font-display text-xl font-semibold text-white">
                    How It Works
                  </h3>
                  <div className="space-y-4">
                    {product.howItWorks.map((item) => (
                      <div
                        key={item.step}
                        className="flex gap-4 border-b border-white/10 pb-4 last:border-b-0 last:pb-0"
                      >
                        <span className="font-display text-lg font-semibold text-[#FF6B00] tabular-nums shrink-0 pt-0.5">
                          {item.step}
                        </span>
                        <div>
                          <p className="font-semibold text-white text-sm sm:text-base">
                            {item.title}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-[#A3A3A3]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits */}
                <div className="space-y-4 border-t border-white/10 pt-8">
                  <h3 className="font-display text-xl font-semibold text-white">
                    Key Benefits
                  </h3>
                  <ul className="space-y-3">
                    {product.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#A3A3A3]"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[#FF6B00]"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Features */}
                <div className="space-y-4 border-t border-white/10 pt-8">
                  <h3 className="font-display text-xl font-semibold text-white">
                    Features Included
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {product.features.map((feature) => (
                      <div
                        key={feature}
                        className="border border-white/10 bg-[#0E0E0E] p-4 text-sm leading-relaxed text-white/90"
                      >
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customization Note */}
                <div className="border-t border-white/10 pt-6">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#FF6B00] uppercase">
                    Business-Specific Customization
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                    {product.customizationNote} Pricing is provided directly upon enquiry based on quantity and customization requirements.
                  </p>
                </div>

                {/* Next Product Link */}
                {nextProduct && (
                  <div className="border-t border-white/10 pt-8 flex items-center justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#A3A3A3]">
                      Next Solution
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(nextProduct.id)}
                      className="group inline-flex items-center gap-2 font-display text-lg font-semibold text-white transition-colors hover:text-[#FF6B00] cursor-pointer"
                    >
                      {nextProduct.title}
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
