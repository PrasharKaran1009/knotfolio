import React from 'react';
import { CHAKRAS } from '@/types/chakra';
import { loadPortfolioContent } from '@/lib/content';
import BrandMark from '@/components/BrandMark';
import RightDotRail from '@/components/RightDotRail';
import ObsidianScrollHero from '@/components/hero/ObsidianScrollHero';
import ChakraSectionShell from '@/components/sections/ChakraSectionShell';

export default function HomePage() {
  const content = loadPortfolioContent();

  return (
    <div className="relative w-full bg-obsidian-bg text-ivory">
      {/* Persistent Top-Left (K) Brand Emblem — smooth-scrolls to top */}
      <BrandMark />

      {/* Persistent Right-Edge Vertical 7-Dot Rail (Desktop) & Bottom Bar (Mobile) */}
      <RightDotRail />

      {/* Single Full-Viewport Surface Hero (100svh) */}
      <ObsidianScrollHero />

      {/* Continuous Top-Down 7-Section Descent (01 -> 07) fed by content/ punchcards */}
      {CHAKRAS.map((chakra, idx) => (
        <ChakraSectionShell
          key={chakra.id}
          chakra={chakra}
          nextColor={CHAKRAS[idx + 1]?.color}
          content={content}
        />
      ))}
    </div>
  );
}
