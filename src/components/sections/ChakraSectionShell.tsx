import React from 'react';
import { ChakraConfig, ChakraId } from '@/types/chakra';
import type { PortfolioContent } from '@/types/portfolio';
import PortfolioSectionBody from './PortfolioSectionBody';
import SectionNextButton from './SectionNextButton';
import Page01SurfaceScene from '@/components/journey/Page01SurfaceScene';
import Page02MidwaterScene from '@/components/journey/Page02MidwaterScene';
import Page03DeepwaterScene from '@/components/journey/Page03DeepwaterScene';
import Page04WormholeScene from '@/components/journey/Page04WormholeScene';
import Page05SpaceScene from '@/components/journey/Page05SpaceScene';
import Page06PlanetScene from '@/components/journey/Page06PlanetScene';
import Page07VolcanoScene from '@/components/journey/Page07VolcanoScene';

interface ChakraSectionShellProps {
  chakra: ChakraConfig;
  nextColor?: string;
  nextId?: ChakraId;
  nextLabel?: string;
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
  nextId,
  nextLabel,
  content,
}: ChakraSectionShellProps) {
  return (
    <section
      id={chakra.id}
      aria-labelledby={`${chakra.id}-heading`}
      className="relative min-h-[100svh] lg:h-[100svh] lg:max-h-[100svh] w-full bg-obsidian-bg flex items-center pt-16 pb-36 md:py-10 md:pb-16 lg:py-9 lg:pb-14 px-4 sm:px-8 lg:px-14 md:pr-20 overflow-hidden scroll-mt-0 snap-start snap-always"
      style={{ '--section-accent': chakra.color } as React.CSSProperties}
    >
      {/* Journey Depth Scenes (Pages 01 -> 07: strictly behind cards z-10) */}
      {chakra.id === 'crown' && <Page01SurfaceScene color={chakra.color} />}
      {chakra.id === 'thirdeye' && <Page02MidwaterScene color={chakra.color} />}
      {chakra.id === 'throat' && <Page03DeepwaterScene color={chakra.color} />}
      {chakra.id === 'heart' && <Page04WormholeScene color={chakra.color} />}
      {chakra.id === 'solar' && <Page05SpaceScene color={chakra.color} />}
      {chakra.id === 'sacral' && <Page06PlanetScene color={chakra.color} />}
      {chakra.id === 'root' && <Page07VolcanoScene color={chakra.color} />}

      {/* Seamless Top Ambient Glow (mirrored with previous section's bottom glow) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[38vh] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 72% 92% at 50% 0%, ${chakra.color}20 0%, ${chakra.color}08 46%, transparent 78%)`,
        }}
      />

      {/* Seamless Bottom Reflection Bleed into Next Section's Accent Color */}
      {nextColor && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[38vh] pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 72% 92% at 50% 100%, ${nextColor}20 0%, ${nextColor}08 46%, transparent 78%)`,
          }}
        />
      )}

      <div className="section-content-layer relative z-10 w-full max-w-[1200px] mx-auto flex flex-col lg:max-h-full transition-opacity duration-300">
        {/* Clean Numbered Section Pill */}
        <div className="flex flex-wrap items-center gap-3 mb-2.5 shrink-0">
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
          className="font-display font-bold text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.12] tracking-tight text-ivory max-w-3xl shrink-0"
        >
          {chakra.sectionTitle}
        </h2>

        <p className="mt-1.5 mb-4 sm:mb-5 text-[14px] sm:text-[15px] leading-[1.5] text-ink-secondary max-w-2xl shrink-0">
          {chakra.tagline}
        </p>

        {/* Real Portfolio & Resume Content loaded from content/ punchcards */}
        <div className="lg:min-h-0 lg:flex-1 lg:overflow-y-auto section-scroll lg:pr-1">
          <PortfolioSectionBody
            sectionId={chakra.id}
            color={chakra.color}
            glowColor={chakra.glowColor}
            content={content}
          />
        </div>
      </div>

      {/* Minimal Down-Arrow Navigation Button to Next Depth (Pages 01 -> 06) */}
      {nextId && nextLabel && (
        <SectionNextButton
          fromId={chakra.id}
          toId={nextId}
          toLabel={nextLabel}
          color={chakra.color}
        />
      )}
    </section>
  );
}
