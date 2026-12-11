'use client';

import React, { useEffect, useState } from 'react';
import { CHAKRAS, ChakraId } from '@/types/chakra';

export default function RightDotRail() {
  const [activeId, setActiveId] = useState<ChakraId | null>(null);

  useEffect(() => {
    const sections = CHAKRAS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id as ChakraId);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScrollTop = () => {
      if (window.scrollY < window.innerHeight * 0.65) {
        setActiveId(null);
      }
    };
    window.addEventListener('scroll', handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, []);

  const scrollToSection = (id: ChakraId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Desktop: Minimal Vertical 7-Dot Orange Rail matching concept mockups */}
      <nav
        aria-label="Chakra Section Navigation (Desktop)"
        className="fixed right-5 sm:right-7 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center py-4"
      >
        {/* Subtle vertical orange hairline spine */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(255, 122, 26, 0.42) 15%, rgba(255, 122, 26, 0.42) 85%, transparent 100%)',
          }}
        />

        <div className="relative flex flex-col items-center gap-6">
          {CHAKRAS.map((chakra) => {
            const isActive = activeId === chakra.id;
            return (
              <button
                key={chakra.id}
                type="button"
                onClick={() => scrollToSection(chakra.id)}
                aria-label={`${chakra.index}. ${chakra.name} — ${chakra.domain}`}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex items-center justify-center w-6 h-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full"
              >
                {/* Hover Label Pill */}
                <span className="pointer-events-none absolute right-8 px-3 py-1 rounded-full border border-obsidian-border bg-obsidian-surface/95 text-[11px] font-mono text-ivory whitespace-nowrap opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 shadow-lg">
                  <span style={{ color: chakra.color }}>{chakra.index}</span>
                  <span className="text-ink-muted mx-1.5">·</span>
                  <span>{chakra.shortLabel}</span>
                </span>

                {/* Ring Dot */}
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-3 h-3 border-2'
                      : 'w-2.5 h-2.5 border-[1.5px] border-accent bg-obsidian-bg group-hover:scale-125 group-hover:border-accent-glow'
                  }`}
                  style={
                    isActive
                      ? {
                          borderColor: chakra.color,
                          backgroundColor: chakra.color,
                          boxShadow: `0 0 12px ${chakra.glowColor}`,
                        }
                      : undefined
                  }
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile: Compact Bottom Pill Rail */}
      <nav
        aria-label="Chakra Section Navigation (Mobile)"
        className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 flex md:hidden items-center gap-2 px-3 py-2 rounded-full border border-obsidian-border bg-obsidian-bg/90 shadow-2xl"
      >
        {CHAKRAS.map((chakra) => {
          const isActive = activeId === chakra.id;
          return (
            <button
              key={chakra.id}
              type="button"
              onClick={() => scrollToSection(chakra.id)}
              aria-label={`${chakra.index}. ${chakra.name} — ${chakra.domain}`}
              aria-current={isActive ? 'true' : undefined}
              className="p-1.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span
                className="block w-2.5 h-2.5 rounded-full border transition-transform"
                style={{
                  borderColor: isActive ? chakra.color : '#FF7A1A',
                  backgroundColor: isActive ? chakra.color : 'transparent',
                  transform: isActive ? 'scale(1.25)' : 'scale(1)',
                }}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
