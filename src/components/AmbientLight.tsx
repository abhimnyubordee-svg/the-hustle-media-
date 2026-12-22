import { useEffect, useRef } from 'react';

/**
 * Subtle desktop cursor-follow orange ambient glow using compositor-only transform.
 * Disabled automatically on coarse-pointer (touch) devices and reduced motion.
 */
export function AmbientLight() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={orbRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.08)_0%,rgba(255,107,0,0.02)_42%,rgba(0,0,0,0)_72%)] lg:block"
      style={{ willChange: 'transform' }}
    />
  );
}
