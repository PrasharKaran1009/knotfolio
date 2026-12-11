import React from 'react';
import { ChakraConfig } from '@/types/chakra';
import type { PortfolioContent } from '@/types/portfolio';
import PortfolioSectionBody from './PortfolioSectionBody';

interface ChakraSectionShellProps {
  chakra: ChakraConfig;
  nextColor?: string;
  content: PortfolioContent;
}

/**
 * Seamless Obsidian Section Shell (01 -> 07):
 * - Zero hard dividing border: top ambient glow reflects this section's 10% accent color,
 *   while bottom reflects the next section's accent color for one continuous descent.
 * - Mobile-safe bottom padding (pb-28 md:pb-32) clears the fixed phone bottom rail cleanly.
 */
export default function ChakraSectionShell({
  chakra,
  nextColor,
  content,
}: ChakraSectionShellProps) {
  return (
    <section
      id={chakra.id}
      aria-labelledby={`${chakra.id}-heading`}
      className="relative min-h-[100svh] w-full bg-obsidian-bg flex items-center pt-20 pb-28 sm:py-28 md:py-32 px-4 sm:px-8 lg:px-16 md:pr-24 overflow-hidden scroll-mt-0"
      style={{ '--section-accent': chakra.color } as React.CSSProperties}
    >
      {/* Seamless Top Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[44vh] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 72% 90% at 50% 0%, ${chakra.color}22 0%, ${chakra.color}08 46%, transparent 78%)`,
        }}
      />

      {/* Seamless Bottom Reflection Bleed into Next Section's Accent Color */}
      {nextColor && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[36vh] pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 72% 95% at 50% 100%, ${nextColor}1e 0%, ${nextColor}07 46%, transparent 78%)`,
          }}
        />
      )}

      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        {/* Clean Numbered Section Pill */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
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
              {chakra.index} · {chakra.shortLabel}
            </span>
          </span>
        </div>

        {/* Section Heading & Subtitle */}
        <h2
          id={`${chakra.id}-heading`}
          className="font-display font-bold text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.15] tracking-tight text-ivory max-w-3xl"
        >
          {chakra.sectionTitle}
        </h2>

        <p className="mt-3 mb-10 text-[15px] sm:text-[17px] leading-[1.65] text-ink-secondary max-w-2xl">
          {chakra.tagline}
        </p>

        {/* Real Portfolio & Resume Content loaded from content/ punchcards */}
        <PortfolioSectionBody
          sectionId={chakra.id}
          color={chakra.color}
          glowColor={chakra.glowColor}
          content={content}
        />
      </div>
    </section>
  );
}
