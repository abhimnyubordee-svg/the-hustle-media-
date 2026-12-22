import type { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

export const TACTILE_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 26,
  mass: 0.85,
};

/**
 * Razor-thin orange scroll progress indicator rendered along the fixed header edge.
 */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothScale }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#FF6B00]/70 via-[#FF6B00] to-white/80"
    />
  );
}

interface MaskedHeadlineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial masked upward reveal for hero headlines and key statements.
 */
export function MaskedReveal({
  children,
  delay = 0,
  className = '',
}: MaskedHeadlineProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0.01 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.82, delay, ease: LUXURY_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Smooth compositor-only scroll reveal that settles cleanly without snapping.
 */
export function ScrollReveal({
  children,
  delay = 0,
  y = 26,
  className = '',
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.7, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HairlineSweepProps {
  className?: string;
  delay?: number;
}

/**
 * Draws a horizontal hairline rule smoothly across the container on view.
 */
export function HairlineSweep({ className = '', delay = 0 }: HairlineSweepProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.3 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: LUXURY_EASE }}
      className={`h-px w-full origin-left bg-white/10 ${className}`}
    />
  );
}
