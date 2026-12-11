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

      {/* Continuous Top-Down 7-Section Descent (01 -> 07) with Seamless Next-Color Bleed */}
      {CHAKRAS.map((chakra, idx) => (
        <ChakraSectionShell
          key={chakra.id}
          chakra={chakra}
          nextColor={CHAKRAS[idx + 1]?.color}
        />
      ))}
    </div>
  );
}
