'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Orbit } from 'lucide-react';
import { CHAKRAS } from '@/types/chakra';

/**
 * Persistent Right-Side Vertical Shortcut Tab Bar
 * Instant 1-click navigation to all 7 chakra realms + Home Orbit,
 * allowing visitors to skip the hero dive animation at any time.
 */
export default function RightChakraTabs() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <>
      {/* Desktop & Tablet: Vertical Right-Side Shortcut Tab Bar */}
      <nav
        aria-label="Chakra Quick Shortcuts (Desktop)"
        className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-stretch gap-1 p-1.5 rounded-2xl border border-white/10 bg-[#07060F]/88 shadow-2xl"
      >
        {/* Home / Orbit Tab */}
        <Link
          href="/"
          aria-current={isHome ? 'page' : undefined}
          title="Return to Cosmic Hero (Orbit)"
          className={`group flex items-center justify-end gap-2 px-2.5 py-1.5 rounded-xl text-[11px] font-mono transition-colors ${
            isHome
              ? 'bg-white/12 text-white font-semibold'
              : 'text-cosmic-muted hover:text-white hover:bg-white/[0.06]'
          }`}
        >
          <span>Orbit</span>
          <Orbit className={`w-3 h-3 shrink-0 ${isHome ? 'text-white' : 'text-cosmic-muted group-hover:text-white'}`} />
        </Link>

        <div className="h-px bg-white/10 mx-1.5 my-0.5" />

        {/* All 7 Chakra Direct Shortcut Tabs */}
        {CHAKRAS.map((chakra) => {
          const isActive = pathname === chakra.route;
          return (
            <Link
              key={chakra.id}
              href={chakra.route}
              aria-current={isActive ? 'page' : undefined}
              title={`${chakra.name} (${chakra.sanskrit}) — ${chakra.shortLabel}`}
              className={`group flex items-center justify-end gap-2.5 px-2.5 py-1.5 rounded-xl text-[11px] font-mono transition-colors border ${
                isActive
                  ? 'text-white font-semibold'
                  : 'border-transparent text-cosmic-muted hover:text-white hover:bg-white/[0.06]'
              }`}
              style={
                isActive
                  ? {
                      borderColor: `${chakra.color}66`,
                      backgroundColor: `${chakra.color}1e`,
                    }
                  : undefined
              }
            >
              <span>{chakra.shortLabel}</span>
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 transition-transform ${
                  isActive ? 'scale-110' : 'opacity-75 group-hover:opacity-100 group-hover:scale-110'
                }`}
                style={{
                  backgroundColor: chakra.color,
                  boxShadow: isActive ? `0 0 8px ${chakra.color}` : 'none',
                }}
              />
            </Link>
          );
        })}
      </nav>

      {/* Mobile: Compact Bottom Horizontal Shortcut Bar */}
      <nav
        aria-label="Chakra Quick Shortcuts (Mobile)"
        className="fixed bottom-3 left-3 right-3 z-40 flex md:hidden items-center gap-1.5 px-2 py-1.5 rounded-2xl border border-white/10 bg-[#07060F]/92 overflow-x-auto shadow-2xl"
      >
        <Link
          href="/"
          aria-current={isHome ? 'page' : undefined}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-mono whitespace-nowrap ${
            isHome ? 'bg-white/15 text-white font-semibold' : 'text-cosmic-muted'
          }`}
        >
          <Orbit className="w-3 h-3" />
          <span>Orbit</span>
        </Link>

        {CHAKRAS.map((chakra) => {
          const isActive = pathname === chakra.route;
          return (
            <Link
              key={chakra.id}
              href={chakra.route}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-mono whitespace-nowrap border ${
                isActive ? 'text-white font-semibold' : 'border-transparent text-cosmic-muted'
              }`}
              style={
                isActive
                  ? { borderColor: `${chakra.color}66`, backgroundColor: `${chakra.color}1e` }
                  : undefined
              }
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: chakra.color }}
              />
              <span>{chakra.shortLabel}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
