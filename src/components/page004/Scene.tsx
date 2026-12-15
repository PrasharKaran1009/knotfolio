'use client';

import React from 'react';
import {
  MarineLifeLayer,
  WormholeVortex,
  WaterRipplesLayer,
} from '@/components/reusable';

interface Page04WormholeSceneProps {
  /** Section 04 Green accent hex (#31D879) */
  color: string;
}

/**
 * Page 04 — The Wormhole Atmosphere (Heart · Project Showcase · Green #31D879):
 * - Surreal gravitational wormhole vortex pulsing at the bottom-center abyss.
 * - Deepwater creatures & particles actively pulled downward and swallowed into the event horizon.
 * - Strictly BEHIND content cards (z-[2]).
 */
export default function Page04WormholeScene({ color }: Page04WormholeSceneProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Mirrored Upper Half of the Page 03 -> 04 Green Portal Glow (zero seam line) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 z-[4] w-[380px] sm:w-[540px] h-[120px]"
        style={{
          background:
            'radial-gradient(ellipse 50% 95% at 50% 0%, rgba(243, 232, 213, 0.30) 0%, rgba(49, 216, 121, 0.34) 22%, rgba(49, 216, 121, 0.10) 56%, transparent 82%)',
        }}
      />
      <WormholeVortex mode="full" color={color} />
      <WaterRipplesLayer color={color} intensity={0.45} />
      <MarineLifeLayer
        species={['squid', 'jelly', 'minnow', 'angler', 'ray']}
        accentColor={color}
        count={14}
        sizeRange={[10, 22]}
        opacityRange={[0.25, 0.52]}
        speed={0.85}
        downwardDrift={2.4}
        pullToBottomCenter
        bubbleCount={24}
      />
    </div>
  );
}
