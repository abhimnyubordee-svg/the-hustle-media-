import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, Layout, MousePointerClick, Share2, Sparkles, Wifi } from 'lucide-react';
import type { ServiceVisualVariant } from '../data/siteData';
import { LUXURY_EASE } from './MotionPrimitives';

interface ServiceVisualProps {
  variant: ServiceVisualVariant;
}

/**
 * Minimal architectural vector/CSS compositions for each agency service.
 * Strictly adheres to Deep Black, Pure White, and Orange #FF6B00.
 */
export function ServiceVisual({ variant }: ServiceVisualProps) {
  if (variant === 'nfc') {
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-[#0B0B0B] border border-white/10">
        <div className="hairline-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-[#FF6B00]/30">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border border-[#FF6B00]/45 animate-thm-nfc-wave"
          />
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#FF6B00]/60">
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF6B00]"
            >
              <Wifi className="h-7 w-7 rotate-90 text-black" strokeWidth={2.2} aria-hidden="true" />
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'social') {
    return (
      <div className="relative flex h-56 w-full flex-col justify-between overflow-hidden bg-[#0B0B0B] border border-white/10 p-6">
        <div className="flex items-center justify-between">
          <Share2 className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-[0.16em] text-[#A3A3A3] uppercase">
            Grid Architecture
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.86 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.055, ease: LUXURY_EASE }}
              className={`aspect-square border ${
                i === 1
                  ? 'border-[#FF6B00] bg-[#FF6B00]/15'
                  : i === 4
                    ? 'border-white/25 bg-white/[0.06]'
                    : 'border-white/10 bg-white/[0.02]'
              } flex items-end p-2`}
            >
              {i === 1 && <span className="h-1.5 w-6 bg-[#FF6B00]" />}
              {i === 4 && <span className="h-1 w-4 bg-white/60" />}
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'meta-ads') {
    return (
      <div className="relative flex h-56 w-full flex-col justify-between overflow-hidden bg-[#0B0B0B] border border-white/10 p-6">
        <div className="flex items-center justify-between">
          <MousePointerClick className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-[0.16em] text-[#A3A3A3] uppercase">
            Campaign Flow
          </span>
        </div>
        <div className="space-y-3">
          {['Audience Focus', 'Creative Variant', 'WhatsApp Enquiry'].map((stage, idx) => (
            <div key={stage} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-white/90">
                <span>{stage}</span>
                <span className="text-[#FF6B00] tabular-nums">0{idx + 1}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden bg-white/10">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.85, delay: 0.12 + idx * 0.14, ease: LUXURY_EASE }}
                  className={`h-full origin-left ${idx === 2 ? 'bg-[#FF6B00] w-full' : idx === 1 ? 'bg-white/70 w-3/4' : 'bg-white/40 w-1/2'}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'google-ads') {
    return (
      <div className="relative flex h-56 w-full flex-col justify-between overflow-hidden bg-[#0B0B0B] border border-white/10 p-6">
        <div className="flex items-center justify-between">
          <Globe className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-[0.16em] text-[#A3A3A3] uppercase">
            Search Intent
          </span>
        </div>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between border border-[#FF6B00]/50 bg-[#121212] px-3.5 py-2.5">
            <span className="text-xs font-medium text-white">High-intent buyer query</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#FF6B00]" aria-hidden="true" />
          </div>
          <div className="border border-white/10 bg-white/[0.02] px-3.5 py-2.5">
            <div className="h-2 w-2/5 bg-white/75" />
            <div className="mt-2 h-1.5 w-4/5 bg-white/25" />
          </div>
          <div className="border border-white/10 bg-white/[0.02] px-3.5 py-2.5 opacity-60">
            <div className="h-2 w-1/3 bg-white/50" />
            <div className="mt-2 h-1.5 w-3/4 bg-white/20" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'website') {
    return (
      <div className="relative flex h-56 w-full flex-col justify-between overflow-hidden bg-[#0B0B0B] border border-white/10 p-6">
        <div className="flex items-center justify-between">
          <Layout className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-[0.16em] text-[#A3A3A3] uppercase">
            Interface Grid
          </span>
        </div>
        <div className="border border-white/15 bg-[#050505] p-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="h-1.5 w-10 bg-white/80" />
            <span className="h-1.5 w-5 bg-[#FF6B00]" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="col-span-2 space-y-2 py-2">
              <div className="h-3 w-4/5 bg-white/85" />
              <div className="h-2 w-3/5 bg-white/30" />
              <div className="mt-2 h-4 w-16 bg-[#FF6B00]" />
            </div>
            <div className="border border-white/10 bg-white/[0.04]" />
          </div>
        </div>
      </div>
    );
  }

  // Branding & Creative Strategy
  return (
    <div className="relative flex h-56 w-full flex-col justify-between overflow-hidden bg-[#0B0B0B] border border-white/10 p-6">
      <div className="flex items-center justify-between">
        <Sparkles className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
        <span className="text-[11px] font-medium tracking-[0.16em] text-[#A3A3A3] uppercase">
          Brand System
        </span>
      </div>
      <div className="flex items-end justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="font-display text-5xl font-bold tracking-tight text-white leading-none"
        >
          Aa
        </motion.div>
        <div className="flex gap-2">
          {[
            { bg: 'border border-white/20 bg-[#050505]', title: 'Deep Black' },
            { bg: 'border border-white/20 bg-white', title: 'Pure White' },
            { bg: 'bg-[#FF6B00]', title: 'Orange #FF6B00' },
          ].map((swatch, idx) => (
            <motion.div
              key={swatch.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: LUXURY_EASE }}
              className={`h-12 w-10 ${swatch.bg}`}
              title={swatch.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
