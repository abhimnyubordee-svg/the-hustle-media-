import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { BrandMark } from './BrandMark';

interface LogoIntroProps {
  onComplete: () => void;
}

const INTRO_DURATION_MS = 2050;

export function LogoIntro({ onComplete }: LogoIntroProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, INTRO_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      role="dialog"
      aria-label="THE HUSTLE MEDIA opening animation"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#000000] px-6 select-none overflow-hidden"
    >
      {/* Subtle architectural orange backlight behind the original THM mark */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.72 }}
        animate={{ opacity: [0, 0.28, 0.16], scale: [0.72, 1.08, 1] }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute h-[420px] w-[420px] sm:h-[580px] sm:w-[580px] rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.45)_0%,rgba(255,107,0,0.08)_42%,rgba(0,0,0,0)_72%)] blur-2xl"
      />

      {/* Precision expanding hairline horizon */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: [0, 1, 1], opacity: [0, 0.65, 0] }}
        transition={{ duration: 1.55, times: [0, 0.55, 1], ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px origin-center bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent"
      />

      {/* Original THM logo revealed via crisp clip + slight scale settle */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, clipPath: 'inset(0% 50% 0% 50%)' }}
        animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.05, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex items-center justify-center"
      >
        <BrandMark
          priority
          className="h-28 sm:h-40 md:h-48 w-auto drop-shadow-[0_12px_36px_rgba(255,107,0,0.16)]"
        />

        {/* Single controlled specular orange-white sweep */}
        <motion.div
          aria-hidden="true"
          initial={{ x: '-140%', opacity: 0 }}
          animate={{ x: '160%', opacity: [0, 0.35, 0] }}
          transition={{ duration: 0.95, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
      </motion.div>

      {/* Thin orange loading rail */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-10 h-[2px] w-40 overflow-hidden bg-white/10"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.75, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full origin-left bg-[#FF6B00]"
        />
      </div>

      {/* Discreet skip button for instant access */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-8 right-6 sm:right-10 px-4 py-2 text-xs font-medium tracking-wider text-[#A3A3A3] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#FF6B00] whitespace-nowrap cursor-pointer"
      >
        Skip Intro
      </button>
    </motion.div>
  );
}
