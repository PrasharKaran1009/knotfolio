'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AudioToggle from './AudioToggle';

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 flex items-start justify-between px-5 sm:px-10 py-5 pointer-events-none transition-colors duration-300 ${
        isHome
          ? 'bg-transparent'
          : 'bg-gradient-to-b from-[#040308]/95 via-[#040308]/75 to-transparent'
      }`}
    >
      {/* Top-Left Brand Block */}
      <div className="select-none pointer-events-auto">
        <Link href="/" className="group block">
          <span className="block text-2xl sm:text-3xl font-display font-medium tracking-tight text-white group-hover:text-chakra-crown transition-colors">
            Knotfolio
          </span>
          <p className="text-xs sm:text-sm font-sans text-cosmic-muted mt-0.5 max-w-xs hidden sm:block">
            A universe of ideas, expressed through technology.
          </p>
        </Link>
      </div>

      {/* Top-Right: Ambient Audio Controller */}
      <div className="pointer-events-auto flex items-center gap-2">
        <AudioToggle />
      </div>
    </header>
  );
}
