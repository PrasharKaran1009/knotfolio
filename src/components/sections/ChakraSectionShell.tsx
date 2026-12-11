import React from 'react';
import { ChakraConfig } from '@/types/chakra';

interface ChakraSectionShellProps {
  chakra: ChakraConfig;
}

/**
 * Phase 3A Styled Chakra Section Shell (01. Crown -> 07. Root).
 * Establishes the dark-cinematic Obsidian layout, localized chakra ambient light,
 * typography hierarchy, and scroll anchor targets ready for Phase 3B inner content.
 */
export default function ChakraSectionShell({ chakra }: ChakraSectionShellProps) {
  return (
    <section
      id={chakra.id}
      aria-labelledby={`${chakra.id}-heading`}
      className="relative min-h-screen w-full bg-obsidian-bg border-t border-obsidian-border/60 flex items-center py-20 sm:py-28 px-5 sm:px-8 lg:px-16 md:pr-24 overflow-hidden scroll-mt-0"
    >
      {/* Restrained Localized Chakra Ambient Light Effect (Secondary Accent Only) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 46% 36% at 50% 0%, ${chakra.color}18 0%, ${chakra.color}06 42%, transparent 74%)`,
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        {/* Section Header Strip */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border bg-obsidian-surface text-xs font-mono font-medium uppercase tracking-widest"
            style={{
              borderColor: `${chakra.color}55`,
              color: chakra.color,
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: chakra.color,
                boxShadow: `0 0 10px ${chakra.glowColor}`,
              }}
            />
            <span>
              {chakra.index} · {chakra.name}
            </span>
          </span>

          <span className="text-xs font-mono text-ink-muted uppercase tracking-wider">
            {chakra.sanskrit}
          </span>
        </div>

        {/* Section Heading & Tagline */}
        <h2
          id={`${chakra.id}-heading`}
          className="font-display font-bold text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.15] tracking-tight text-ivory max-w-3xl"
        >
          {chakra.sectionTitle}
        </h2>

        <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.65] text-ink-secondary max-w-2xl">
          {chakra.tagline}
        </p>

        {/* Obsidian Architectural Container Ready for Phase 3B Content */}
        <div className="mt-10 p-6 sm:p-8 rounded-[20px] border border-obsidian-border bg-obsidian-surface shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-obsidian-border/80">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={chakra.asset}
                alt={`${chakra.name} chakra emblem`}
                width={36}
                height={36}
                className="w-9 h-9 object-contain opacity-90"
              />
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-accent">
                  Section {chakra.index} · Ready for Content Build
                </p>
                <p className="text-sm font-sans text-ink-soft mt-0.5">{chakra.domain}</p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-obsidian-border bg-obsidian-elevated text-[11px] font-mono text-ink-secondary self-start sm:self-center">
              Anchor: <span className="text-ivory">{chakra.anchor}</span>
            </span>
          </div>

          <p className="mt-5 text-sm sm:text-base font-sans text-ink-secondary leading-relaxed max-w-3xl">
            {chakra.plannedScope}
          </p>
        </div>
      </div>
    </section>
  );
}
