import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import {
  AGENCY_SERVICES,
  buildWhatsAppUrl,
  type PageRoute,
} from '../data/siteData';
import { NfcMockup3D } from '../components/NfcMockup3D';
import { ServiceVisual } from '../components/ServiceVisual';
import { MaskedReveal } from '../components/MotionPrimitives';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
  onEnquireViaForm: (serviceOption: string) => void;
  onOpenProduct: (productId: string) => void;
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
};

export function ServicesPage({
  onNavigate,
  onEnquireViaForm,
  onOpenProduct,
}: ServicesPageProps) {
  const nfcService = AGENCY_SERVICES[0];
  const otherServices = AGENCY_SERVICES.slice(1);

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Page Intro */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FF6B00] uppercase">
            Capabilities &amp; Craft
          </p>
          <h1 className="font-display text-[clamp(2.2rem,4.5vw,4rem)] font-bold tracking-[-0.03em] leading-[1.05] text-white">
            <MaskedReveal delay={0.08}>
              <span>SERVICES</span>
            </MaskedReveal>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg leading-relaxed text-[#A3A3A3]"
          >
            Led by our signature NFC Smart Solutions and supported by focused
            social media, paid advertising, web development, and creative branding.
          </motion.p>
        </div>
      </section>

      {/* 1. FEATURED PRIMARY SERVICE: NFC SMART SOLUTIONS */}
      <section className="mx-auto mt-14 max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.article
          {...fadeUp}
          className="grid overflow-hidden rounded-2xl border border-[#FF6B00]/45 bg-[#0C0C0C] lg:grid-cols-12 items-stretch"
        >
          <div className="flex flex-col justify-between gap-8 p-7 sm:p-10 lg:col-span-6 lg:p-12">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-xs text-[#A3A3A3]">
                <span className="font-semibold text-[#FF6B00] tabular-nums">
                  {nfcService.index}
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="text-[#FF6B00] font-medium">
                  {nfcService.category}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.06]">
                {nfcService.title}
              </h2>

              <p className="text-base leading-relaxed text-[#A3A3A3]">
                {nfcService.description}
              </p>

              <ul className="space-y-2.5 pt-2">
                {nfcService.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-sm leading-relaxed text-white/90"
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

            <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => onNavigate('nfc-products')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#FF7E24] cursor-pointer whitespace-nowrap"
              >
                Explore NFC Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(nfcService.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Enquiry
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            onClick={() => onOpenProduct('google-review-nfc-stands')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenProduct('google-review-nfc-stands');
              }
            }}
            aria-label="Inspect Google Review NFC Stand showcase"
            className="relative flex min-h-[340px] sm:min-h-[420px] items-center justify-center overflow-hidden border-t lg:border-t-0 lg:border-l border-white/10 bg-[#070707] px-4 py-10 lg:col-span-6 cursor-pointer"
          >
            <div
              aria-hidden="true"
              className="hairline-grid pointer-events-none absolute inset-0 opacity-45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,107,0,0.16)_0%,rgba(7,7,7,0)_65%)]"
            />
            <NfcMockup3D variant="review-stand" size="standard" className="relative z-10 w-full" />
          </div>
        </motion.article>
      </section>

      {/* 2–6. SUPPORTING DIGITAL AGENCY SERVICES */}
      <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 border-b border-white/10 pb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Digital Marketing, Web &amp; Brand Strategy
          </h2>
          <p className="text-xs text-[#A3A3A3]">
            Tailored retainers &amp; project-based engagements
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {otherServices.map((service, idx) => (
            <motion.article
              key={service.id}
              {...fadeUp}
              transition={{
                duration: 0.5,
                delay: (idx % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0B] p-6 sm:p-8 ${
                idx === otherServices.length - 1 ? 'md:col-span-2 md:grid md:grid-cols-12 md:gap-8 md:items-center' : ''
              }`}
            >
              <div className={idx === otherServices.length - 1 ? 'md:col-span-5' : ''}>
                <ServiceVisual variant={service.visualVariant} />
              </div>

              <div
                className={`mt-6 flex flex-1 flex-col justify-between gap-6 ${
                  idx === otherServices.length - 1 ? 'md:mt-0 md:col-span-7' : ''
                }`}
              >
                <div className="space-y-3">
                  <p className="text-xs text-[#A3A3A3]">
                    <span className="font-semibold text-[#FF6B00] tabular-nums">
                      {service.index}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-white/25">
                      ·
                    </span>
                    {service.category}
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#A3A3A3]">
                    {service.description}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A3A3A3]"
                      >
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#FF6B00]"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-white/[0.06] border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
                    Enquire on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => onEnquireViaForm(service.serviceOption)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3A3A3] transition-colors hover:text-white cursor-pointer whitespace-nowrap"
                  >
                    Use Contact Form
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
