'use client';

import React from 'react';
import { useActiveSectionTheme } from '@/hooks/useActiveSectionTheme';

export default function BrandMark() {
  const { accentColor, accentGlow } = useActiveSectionTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top (Knotfolio home)"
      title="Return to top"
      className="fixed top-5 left-5 sm:top-7 sm:left-8 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[1.5px] bg-obsidian-bg/75 flex items-center justify-center font-display font-bold text-lg sm:text-xl tracking-tight transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
      style={{
        borderColor: accentColor,
        color: accentColor,
        boxShadow: `0 0 18px -6px ${accentGlow}`,
      }}
    >
      K
    </button>
  );
}
