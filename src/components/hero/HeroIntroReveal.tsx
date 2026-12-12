'use client';

import React, { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroIntroRevealProps {
  onExploreClick: () => void;
}

/**
 * Centered Hero Copy with an "Upside-Down World" Circular Mask Reveal.
 * Driven by pre-paint CSS variables (--hero-accent / --hero-accent-hover / --hero-btn-glow)
 * so Day (Electric Orange) and Night (Moonlit Pearl) paint on frame 1 with zero flash.
 */
export default function HeroIntroReveal({ onExploreClick }: HeroIntroRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [maskPos, setMaskPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMaskPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={(e) => {
        handleMouseMove(e);
        setIsHovered(true);
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setIsHovered(false)}
      className="absolute left-1/2 top-[51%] sm:top-[56%] -translate-x-1/2 -translate-y-1/2 z-40 w-[92vw] max-w-2xl text-center pointer-events-auto"
    >
      <div className="relative p-3.5 sm:p-7 rounded-3xl">
        {/* BASE LAYER: Outer World (Obsidian / Ivory / Orange) */}
        <div className="flex flex-col items-center">
          <h1 className="font-display font-extrabold tracking-tight leading-[1.06] sm:leading-[1.04] text-[36px] sm:text-[54px] lg:text-[72px]">
            <span className="block text-ivory">Engineering</span>
            <span className="block text-ink-slate">Systems with</span>
            <span className="block text-[var(--hero-accent)] transition-colors duration-700">
              Purpose.
            </span>
          </h1>

          <p className="mt-4 sm:mt-6 text-[15px] sm:text-[18px] leading-[1.6] sm:leading-[1.65] font-sans text-ink-soft max-w-[330px] sm:max-w-[480px] mx-auto">
            I&apos;m Karan — an engineer who loves building real systems, exploring AI, and
            turning complex ideas into working products.
          </p>

          <div className="mt-auto pt-6 sm:pt-8">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center justify-center gap-2.5 min-w-[196px] sm:min-w-[216px] px-6 py-3 sm:px-7 sm:py-3.5 rounded-full bg-[var(--hero-accent)] hover:bg-[var(--hero-accent-hover)] text-obsidian-bg font-sans font-semibold text-[14px] sm:text-[15px] transition-all duration-300 hover:scale-[1.03] shadow-[0_0_26px_var(--hero-btn-glow)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 stroke-[2.4]" />
            </button>
          </div>
        </div>

        {/* UPSIDE-DOWN REVEAL LAYER: Circular Accent Lens (Orange by day, Moonlit Pearl at night) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 p-3.5 sm:p-7 rounded-3xl bg-[var(--hero-accent)] text-obsidian-bg select-none flex flex-col items-center transition-colors duration-700"
          style={{
            clipPath: `circle(${isHovered ? 215 : 0}px at ${maskPos.x}px ${maskPos.y}px)`,
            transition: 'clip-path 0.14s ease-out',
          }}
        >
          <p className="font-display font-extrabold tracking-tight leading-[1.06] sm:leading-[1.04] text-[36px] sm:text-[54px] lg:text-[72px]">
            <span className="block text-obsidian-bg">Making Stuff</span>
            <span className="block text-obsidian-bg/75">That Comes</span>
            <span className="block text-obsidian-bg">in Mind.</span>
          </p>

          <p className="mt-4 sm:mt-6 text-[15px] sm:text-[18px] leading-[1.6] sm:leading-[1.65] font-sans font-medium text-obsidian-bg/90 max-w-[330px] sm:max-w-[480px] mx-auto">
            I am Knot — trying to combine different aspects of me into one place.
          </p>

          <div className="mt-auto pt-6 sm:pt-8">
            <span className="inline-flex items-center justify-center gap-2.5 min-w-[196px] sm:min-w-[216px] px-6 py-3 sm:px-7 sm:py-3.5 rounded-full bg-obsidian-bg text-[var(--hero-accent)] font-sans font-semibold text-[14px] sm:text-[15px] transition-colors duration-700">
              <span>Come Take a Look</span>
              <ArrowRight className="w-4 h-4 stroke-[2.4]" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
