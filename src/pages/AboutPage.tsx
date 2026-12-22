import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl, type PageRoute } from '../data/siteData';
import { BrandMark } from '../components/BrandMark';
import { HairlineSweep, MaskedReveal } from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
};

const PRINCIPLES = [
  {
    index: '01',
    title: 'Smart Technology, Real Utility',
    body: 'We pair tactile NFC hardware with practical digital journeys so every tap, scan, and click removes friction for your customers.',
  },
  {
    index: '02',
    title: 'Intentional Creative Direction',
    body: 'Generic templates blur businesses together. Every layout, campaign, and identity system is shaped around clarity, distinction, and trust.',
  },
  {
    index: '03',
    title: 'Built for Business Communication',
    body: 'Whether welcoming a guest at your counter or reaching a prospect online, every touchpoint is aligned to help your brand communicate with confidence.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Intro Hero */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end pb-16">
          <div className="lg:col-span-8 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-semibold tracking-[0.2em] text-[#FF6B00] uppercase"
            >
              About {BRAND.name}
            </motion.p>
            <h1 className="font-display text-[clamp(2.35rem,5vw,4.6rem)] font-bold tracking-[-0.03em] leading-[1.04] text-white">
              <MaskedReveal delay={0.08}>
                <span>WE BUILD BRANDS</span>
              </MaskedReveal>
              <MaskedReveal delay={0.18}>
                <span className="text-[#FF6B00]">THAT GROW.</span>
              </MaskedReveal>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#A3A3A3]"
            >
              THE HUSTLE MEDIA helps businesses strengthen their digital presence,
              elevate everyday customer experiences, and sharpen brand communication
              through creative strategy, smart NFC technology, and focused digital marketing.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex lg:justify-end"
          >
            <div className="w-full max-w-xs border border-white/10 bg-[#0B0B0B] p-6 space-y-3">
              <p className="text-xs font-medium tracking-[0.16em] text-[#A3A3A3] uppercase">
                Based In
              </p>
              <p className="font-display text-lg font-semibold text-white">
                {BRAND.location}
              </p>
              <p className="text-xs leading-relaxed text-[#A3A3A3]">
                Working directly with businesses on smart NFC experiences, web
                platforms, branding, and digital growth.
              </p>
            </div>
          </motion.div>
        </div>
        <HairlineSweep />
      </section>

      {/* Philosophy Centerpiece */}
      <section className="relative my-20 sm:my-28 overflow-hidden border-y border-white/10 bg-[#090909] py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="hairline-grid pointer-events-none absolute inset-0 opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,0,0.12)_0%,rgba(9,9,9,0)_64%)]"
        />

        <motion.div
          {...fadeUp}
          className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8 space-y-8"
        >
          <div className="flex justify-center">
            <BrandMark className="h-16 sm:h-20 w-auto" />
          </div>
          <p className="text-xs font-semibold tracking-[0.22em] text-[#FF6B00] uppercase">
            Our Philosophy
          </p>
          <blockquote className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-bold tracking-[-0.025em] leading-[1.08] text-white">
            &ldquo;{BRAND.tagline}&rdquo;
          </blockquote>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#A3A3A3]">
            Markets move quickly, and copying what everyone else posts never creates
            lasting recognition. We focus on thoughtful execution that feels native to
            your business — uniting real-world customer touchpoints with modern digital
            storytelling.
          </p>
        </motion.div>
      </section>

      {/* Core Principles */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div {...fadeUp} className="mb-12 max-w-xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FF6B00] uppercase">
            How We Approach Every Project
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Built around clarity, craft, and purpose.
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3 border-t border-white/10 pt-10">
          {PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.index}
              {...fadeUp}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="space-y-3"
            >
              <p className="font-display text-sm font-semibold text-[#FF6B00] tabular-nums">
                {item.index}.
              </p>
              <h3 className="font-display text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#A3A3A3]">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          {...fadeUp}
          className="mt-20 flex flex-col gap-6 rounded-2xl border border-white/10 bg-[#0B0B0B] p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Let&apos;s build something memorable for your business.
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3]">
              Explore our smart NFC products or reach out directly to discuss your goals.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('nfc-products')}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#FF7E24] cursor-pointer whitespace-nowrap"
            >
              Explore NFC Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={buildWhatsAppUrl(
                'Hello THE HUSTLE MEDIA, I would like to learn more about working with your agency.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
