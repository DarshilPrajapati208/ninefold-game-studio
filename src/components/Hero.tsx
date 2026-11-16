import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_ART, HERO_COPY, STUDIO_META } from '../data/studio';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[clamp(560px,80vh,860px)] w-full flex-col justify-between overflow-hidden bg-[var(--ink)]"
    >
      {/* Full-bleed key art */}
      <div className="absolute inset-0 overflow-hidden bg-[#181B20]">
        {!imageError ? (
          <motion.img
            src={HERO_ART.src}
            alt={HERO_ART.alt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            initial={prefersReducedMotion ? false : { scale: 1.04 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.3, ease: EASE_OUT_EXPO }}
            className="h-full w-full object-cover object-center will-change-transform"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center bg-[#181B20]"
          >
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
              NINEFOLD BRISTOL
            </span>
          </div>
        )}
        {/* Flat contrast wash (no CSS gradient) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#131417]/40 md:bg-[#131417]/30"
        />
      </div>

      {/* Top left copy below 70px navbar */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pt-[106px] md:px-10 md:pt-[118px]">
        <div className="max-w-[34ch]">
          <p className="font-sans-body text-[16px] md:text-[18px] font-light leading-[1.5] text-[var(--paper)]">
            {HERO_COPY.topLine}
          </p>
          <p className="font-mono-meta mt-2 text-[11px] uppercase tracking-[0.06em] text-[var(--paper)]/80">
            {STUDIO_META}
          </p>
        </div>
      </div>

      {/* Bottom edge full-width studio wordmark */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-4 pt-12 md:px-10 md:pb-4">
        <motion.h1
          initial={prefersReducedMotion ? false : { y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: EASE_OUT_EXPO }}
          className="font-display font-black uppercase text-[var(--paper)] leading-[0.9] tracking-[-0.04em] select-none"
        >
          {/* Mobile (<768px): drops to two lines at 52px */}
          <span className="block md:hidden text-[52px] leading-[0.9] tracking-[-0.04em]">
            NINE
            <br />
            FOLD
          </span>
          {/* Desktop & tablet: single line spanning full width */}
          <span className="hidden md:block text-[clamp(76px,15.5vw,216px)] leading-[0.84] tracking-[-0.045em]">
            {HERO_COPY.wordmark}
          </span>
        </motion.h1>
      </div>
    </section>
  );
}
