'use client';

import React from 'react';

export default function BrandMark() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top (Knotfolio home)"
      title="Return to top"
      className="fixed top-5 left-5 sm:top-7 sm:left-8 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[1.5px] border-accent/90 bg-obsidian-bg/75 hover:bg-accent/15 text-accent flex items-center justify-center font-display font-bold text-lg sm:text-xl tracking-tight transition-all duration-200 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,122,26,0.32)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      K
    </button>
  );
}
