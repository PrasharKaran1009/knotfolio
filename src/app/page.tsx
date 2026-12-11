import React from 'react';
import { CHAKRAS } from '@/types/chakra';
import BrandMark from '@/components/BrandMark';
import RightDotRail from '@/components/RightDotRail';
import ObsidianScrollHero from '@/components/hero/ObsidianScrollHero';
import ChakraSectionShell from '@/components/sections/ChakraSectionShell';

export default function HomePage() {
  return (
    <div className="relative w-full bg-obsidian-bg text-ivory">
      {/* Persistent Top-Left (K) Brand Emblem — smooth-scrolls to top */}
      <BrandMark />

      {/* Persistent Right-Edge Vertical 7-Dot Navigation Rail */}
      <RightDotRail />

      {/* Pages 1 & 2: Sticky 220vh 5-Plane Depth Hero (Split -> Center Zoom Hub) */}
      <ObsidianScrollHero />

      {/* Pages 3–9: Continuous Top-Down 7-Chakra Scroll Journey (01. Crown -> 07. Root) */}
      {CHAKRAS.map((chakra) => (
        <ChakraSectionShell key={chakra.id} chakra={chakra} />
      ))}
    </div>
  );
}
