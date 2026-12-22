import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  AGENCY_SERVICES,
  BRAND,
  buildWhatsAppUrl,
  NFC_PRODUCTS,
  type PageRoute,
} from '../data/siteData';
import { NfcMockup3D } from '../components/NfcMockup3D';
import { LUXURY_EASE, MaskedReveal, TACTILE_SPRING } from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenProduct: (productId: string) => void;
}

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

export function HomePage({ onNavigate, onOpenProduct }: HomePageProps) {
  const [heroFlipped, setHeroFlipped] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const cardParallaxY = useTransform(heroScroll, [0, 1], [0, 64]);
  const copyParallaxY = useTransform(heroScroll, [0, 1], [0, 28]);
  const glowParallaxY = useTransform(heroScroll, [0, 1], [0, 96]);

  const featuredNfc = NFC_PRODUCTS.filter((p) => p.featuredOnHome);
  const secondaryServices = AGENCY_SERVICES.filter((s) => !s.featured);

  return (
    <div className="relative">
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/10 pt-28 pb-20 sm:pt-36 sm:pb-28 lg:min-h-[90vh] lg:flex lg:items-center"
      >
        {/* Precision grid & restrained orange accent lighting with scroll parallax */}
        <div
          aria-hidden="true"
          className="hairline-grid pointer-events-none absolute inset-0 opacity-45"
        />
        <motion.div
          aria-hidden="true"
          style={{ y: glowParallaxY }}
          className="pointer-events-none absolute -top-24 right-[-10%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.18)_0%,rgba(255,107,0,0.03)_48%,rgba(5,5,5,0)_74%)] blur-2xl"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
          {/* Copy Column */}
          <motion.div style={{ y: copyParallaxY }} className="lg:col-span-7 space-y-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="text-xs font-semibold tracking-[0.22em] text-[#FF6B00] uppercase"
            >
              {BRAND.tagline}
            </motion.p>

            <h1 className="font-display text-[clamp(2.3rem,4.9vw,4.4rem)] font-bold tracking-[-0.03em] leading-[1.04] text-white">
              <MaskedReveal delay={0.08}>
                <span>WE TURN EVERYDAY</span>
              </MaskedReveal>
              <MaskedReveal delay={0.16}>
                <span>BUSINESSES INTO</span>
              </MaskedReveal>
              <MaskedReveal delay={0.24}>
                <span className="text-[#FF6B00]">UNFORGETTABLE</span>{' '}
                <span>BRANDS.</span>
              </MaskedReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: LUXURY_EASE }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[#A3A3A3]"
            >
              From smart NFC experiences to powerful digital marketing, we help
              businesses create meaningful connections and grow with confidence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: LUXURY_EASE }}
              className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={TACTILE_SPRING}
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#FF7E24] focus-visible:outline-2 focus-visible:outline-white cursor-pointer whitespace-nowrap"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={TACTILE_SPRING}
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-transparent px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] focus-visible:outline-2 focus-visible:outline-[#FF6B00] cursor-pointer whitespace-nowrap"
              >
                Let&apos;s Talk
              </motion.button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.46 }}
              className="pt-2 text-xs text-[#A3A3A3]"
            >
              Smart NFC Hardware · Digital Marketing · Web Development · {BRAND.location}
            </motion.p>
          </motion.div>

          {/* Interactive 3D Centerpiece Column with Scroll Parallax & Slow Precision Orbit Rings */}
          <motion.div
            style={{ y: cardParallaxY }}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.22, ease: LUXURY_EASE }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="relative flex w-full min-h-[340px] sm:min-h-[400px] items-center justify-center">
              {/* Crisp rotating geometric orbital rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[296px] w-[296px] sm:h-[368px] sm:w-[368px] rounded-full border border-white/[0.08] animate-thm-orbit"
              >
                <span className="absolute -top-[2px] left-1/2 h-[3px] w-10 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[224px] w-[224px] sm:h-[278px] sm:w-[278px] rounded-full border border-dashed border-[#FF6B00]/28 animate-thm-orbit-reverse"
              />

              <NfcMockup3D
                variant="review-card"
                size="hero"
                flipped={heroFlipped}
                onToggleFlip={() => setHeroFlipped((prev) => !prev)}
                className="w-full py-10"
              />
            </div>
            <p className="mt-3 text-center text-xs text-[#A3A3A3]">
              Interactive 3D Preview — Move cursor to tilt or flip for QR backup
            </p>
          </motion.div>
        </div>
      </section>

      {/* LUXURY CAPABILITY RIBBON */}
      <div
        aria-label="Core capabilities overview"
        className="relative overflow-hidden border-b border-white/10 bg-[#080808] py-4"
      >
        <div className="flex w-max items-center gap-10 whitespace-nowrap animate-thm-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10" aria-hidden={dup === 1}>
              {[
                'Google Review NFC Cards',
                'Acrylic Review Stands',
                'Digital Business Cards',
                'QR Digital Menus',
                'Custom NFC Solutions',
                'Social Media Management',
                'Meta Ads',
                'Google Ads',
                'Website Development',
                'Creative Branding',
              ].map((label) => (
                <span
                  key={`${dup}-${label}`}
                  className="inline-flex items-center gap-10 text-xs sm:text-sm font-medium tracking-[0.14em] text-[#A3A3A3] uppercase"
                >
                  <span>{label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. PRIMARY NFC SOLUTIONS SPOTLIGHT */}
      <section className="relative border-b border-white/10 bg-[#070707] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            {...fadeUp}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-10"
          >
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#FF6B00] uppercase">
                Signature Category · NFC Smart Solutions
              </p>
              <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-bold tracking-[-0.025em] leading-[1.06] text-white">
                MAKE EVERY CONNECTION COUNT.
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#A3A3A3]">
                Smart NFC solutions designed to bring your customers closer to your business.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('nfc-products')}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#FF6B00] cursor-pointer whitespace-nowrap self-start lg:self-end"
            >
              View All NFC Products
              <ArrowRight
                className="h-4 w-4 text-[#FF6B00] transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </motion.div>

          {/* Asymmetric 2x2 Showcase Grid */}
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {featuredNfc.map((product, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <motion.article
                  key={product.id}
                  {...fadeUp}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`${spanClass} group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0D] transition-colors duration-300 hover:border-[#FF6B00]/50`}
                >
                  {/* 3D Mockup Stage */}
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
                    aria-label={`Inspect ${product.title} details`}
                    className="relative flex min-h-[300px] sm:min-h-[330px] items-center justify-center overflow-hidden border-b border-white/[0.08] bg-[#080808] px-4 py-8 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,0,0.09)_0%,rgba(8,8,8,0)_65%)] opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <NfcMockup3D
                      variant={product.mockupVariant}
                      size="compact"
                      className="relative z-10 w-full"
                    />
                  </div>

                  {/* Clean Metadata + Title + Actions */}
                  <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
                    <div className="space-y-2.5">
                      <p className="text-xs text-[#A3A3A3]">
                        <span className="font-semibold text-[#FF6B00] tabular-nums">
                          {product.index}
                        </span>
                        <span aria-hidden="true" className="mx-2 text-white/25">
                          ·
                        </span>
                        {product.category}
                      </p>
                      <h3 className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-white">
                        {product.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#A3A3A3] max-w-xl">
                        {product.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#FF6B00] cursor-pointer whitespace-nowrap"
                      >
                        Inspect Details
                        <ArrowRight className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
                      </button>

                      <a
                        href={buildWhatsAppUrl(product.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3A3A3] transition-colors hover:text-white whitespace-nowrap"
                      >
                        Get a Quote
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* 3-Step Contactless Flow Strip */}
          <motion.div
            {...fadeUp}
            className="mt-16 grid gap-8 border-t border-white/10 pt-12 md:grid-cols-3"
          >
            {[
              {
                step: '01',
                title: 'Tap or Scan Instantly',
                body: 'Customers tap their smartphone on your custom NFC card or stand — or scan the printed QR backup.',
              },
              {
                step: '02',
                title: 'Zero-Search Brand Experience',
                body: 'Their browser opens straight to your Google review form, digital profile, or mobile menu with no app required.',
              },
              {
                step: '03',
                title: 'Consistent Physical Authority',
                body: 'Every checkout counter, table, and client meeting reflects a cohesive, premium brand identity.',
              },
            ].map((item) => (
              <div key={item.step} className="space-y-2.5">
                <span className="font-display text-sm font-semibold text-[#FF6B00] tabular-nums">
                  {item.step}.
                </span>
                <h3 className="font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A3A3A3]">
                  {item.body}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. SECONDARY AGENCY SERVICES */}
      <section className="relative border-b border-white/10 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            {...fadeUp}
            className="grid gap-10 lg:grid-cols-12 lg:items-start"
          >
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#FF6B00] uppercase">
                Full-Scope Capabilities
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3.5vw,3rem)] font-bold tracking-[-0.025em] leading-[1.08] text-white">
                Smart hardware paired with digital momentum.
              </h2>
              <p className="text-base leading-relaxed text-[#A3A3A3] max-w-md">
                Beyond NFC products, THE HUSTLE MEDIA supports brands with structured
                social communication, performance campaigns, custom websites, and
                creative identity direction.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] cursor-pointer whitespace-nowrap"
              >
                Explore All Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
              {secondaryServices.map((service, idx) => (
                <motion.div
                  key={service.id}
                  {...fadeUp}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group py-7 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="flex gap-5 max-w-xl">
                    <span className="font-display text-lg font-semibold text-[#FF6B00] tabular-nums shrink-0 pt-0.5">
                      0{idx + 1}.
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-white transition-colors group-hover:text-[#FF6B00]">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#A3A3A3]">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    aria-label={`View ${service.title}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/12 text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] cursor-pointer self-start sm:self-center"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. CLOSING CONVERSION BAND */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,107,0,0.16)_0%,rgba(5,5,5,0)_72%)]"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
          <motion.div {...fadeUp} className="space-y-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#FF6B00] uppercase">
              {BRAND.tagline}
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.3rem)] font-bold tracking-[-0.025em] leading-[1.08] text-white">
              Ready to upgrade how customers experience your brand?
            </h2>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-[#A3A3A3]">
              Start a direct conversation with THE HUSTLE MEDIA about custom NFC
              hardware or digital growth services.
            </p>
            <div className="flex flex-col items-center justify-center gap-3.5 pt-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(
                  'Hello THE HUSTLE MEDIA, I would like to discuss NFC products and agency services.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#FF7E24] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Start on WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/20 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] cursor-pointer whitespace-nowrap"
              >
                Open Contact Form
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
