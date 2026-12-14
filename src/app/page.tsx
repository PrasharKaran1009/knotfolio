import React from 'react';
import { CHAKRAS } from '@/types/chakra';
import { loadPortfolioContent } from '@/lib/content';
import BrandMark from '@/components/BrandMark';
import RightDotRail from '@/components/RightDotRail';
import SceneryModeToggle from '@/components/SceneryModeToggle';
import ObsidianScrollHero from '@/components/hero/ObsidianScrollHero';
import GlobalJourneyDiver from '@/components/journey/GlobalJourneyDiver';
import ChakraSectionShell from '@/components/sections/ChakraSectionShell';

export default function HomePage() {
  const content = loadPortfolioContent();

  return (
    <div className="relative w-full bg-obsidian-bg text-ivory">
      {/* Persistent Top-Left (K) Brand Emblem — smooth-scrolls to top */}
      <BrandMark />

      {/* Persistent Top-Right Scenery Mode Toggle (Pages 01 -> 07) */}
      <SceneryModeToggle />

      {/* Persistent Right-Edge Vertical 7-Dot Rail (Desktop) & Bottom Bar (Mobile) */}
      <RightDotRail />

      {/* Single Persistent Viewport Diver across Pages 01 -> 07 (never disappears between sections) */}
      <GlobalJourneyDiver />

      {/* Single Full-Viewport Surface Hero (100svh) */}
      <ObsidianScrollHero />

      {/* Continuous Top-Down 7-Section Descent (01 -> 07) fed by content/ punchcards */}
      {CHAKRAS.map((chakra, idx) => (
        <ChakraSectionShell
          key={chakra.id}
          chakra={chakra}
          nextColor={CHAKRAS[idx + 1]?.color}
          nextId={CHAKRAS[idx + 1]?.id}
          nextLabel={CHAKRAS[idx + 1]?.sectionTitle}
          content={content}
        />
      ))}
    </div>
  );
}
