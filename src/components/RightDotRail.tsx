'use client';

import React from 'react';
import { CHAKRAS, ChakraId } from '@/types/chakra';
import { useActiveSectionTheme } from '@/hooks/useActiveSectionTheme';

export default function RightDotRail() {
  const { activeId, activeSection, accentColor, accentGlow } = useActiveSectionTheme();

  const scrollToSection = (id: ChakraId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Desktop: Vertical 7-Dot Rail synced to current section's 10% accent color */}
      <nav
        aria-label="Section Navigation (Desktop)"
        className="fixed right-5 sm:right-7 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center py-4"
      >
        {/* Vertical hairline tinted to active section's 10% accent */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px pointer-events-none transition-all duration-300"
          style={{
            background: `linear-gradient(to bottom, transparent 0%, color-mix(in srgb, ${accentColor} 44%, transparent) 15%, color-mix(in srgb, ${accentColor} 44%, transparent) 85%, transparent 100%)`,
          }}
        />

        <div className="relative flex flex-col items-center gap-6">
          {CHAKRAS.map((section) => {
            const isActive = activeId === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                aria-label={`${section.index}. ${section.domain}`}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex items-center justify-center w-6 h-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory rounded-full"
              >
                {/* Clean Hover Label Pill (no chakra names) */}
                <span className="pointer-events-none absolute right-8 px-3 py-1 rounded-full border border-obsidian-border bg-obsidian-surface/95 text-[11px] font-mono text-ivory whitespace-nowrap opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 shadow-lg">
                  <span style={{ color: section.color }}>{section.index}</span>
                  <span className="text-ink-muted mx-1.5">·</span>
                  <span>{section.shortLabel}</span>
                </span>

                {/* Ring Dot */}
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-3 h-3 border-2'
                      : 'w-2.5 h-2.5 border-[1.5px] bg-obsidian-bg group-hover:scale-125'
                  }`}
                  style={
                    isActive
                      ? {
                          borderColor: accentColor,
                          backgroundColor: accentColor,
                          boxShadow: `0 0 12px ${accentGlow}`,
                        }
                      : {
                          borderColor: accentColor,
                        }
                  }
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile: Compact Touch-Friendly Bottom Pill Rail with Active Section Label */}
      <nav
        aria-label="Section Navigation (Mobile)"
        className="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-50 flex md:hidden flex-col items-center gap-1.5 max-w-[94vw]"
      >
        {activeSection && (
          <span
            className="px-2.5 py-0.5 rounded-full border bg-obsidian-bg/90 text-[10px] font-mono tracking-wider text-ivory shadow-lg"
            style={{ borderColor: `color-mix(in srgb, ${accentColor} 34%, transparent)` }}
          >
            <span style={{ color: accentColor }}>{activeSection.index}</span>
            <span className="text-ink-muted mx-1">·</span>
            <span>{activeSection.shortLabel}</span>
          </span>
        )}
        <div
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border bg-obsidian-bg/92 backdrop-blur-md shadow-2xl"
          style={{ borderColor: `color-mix(in srgb, ${accentColor} 26%, transparent)` }}
        >
          {CHAKRAS.map((section) => {
            const isActive = activeId === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                aria-label={`${section.index}. ${section.domain}`}
                aria-current={isActive ? 'true' : undefined}
                className="w-8 h-8 flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
              >
                <span
                  className="block w-2.5 h-2.5 rounded-full border transition-all duration-300"
                  style={{
                    borderColor: accentColor,
                    backgroundColor: isActive ? accentColor : 'transparent',
                    transform: isActive ? 'scale(1.3)' : 'scale(1)',
                  }}
                />
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
