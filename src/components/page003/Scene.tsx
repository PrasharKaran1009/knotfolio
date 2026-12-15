'use client';

import React from 'react';
import {
  MarineLifeLayer,
  GlowingFloraLayer,
  WaterRipplesLayer,
} from '@/components/reusable';

interface Page03DeepwaterSceneProps {
  /** Section 03 Cyan accent hex (#27B9FF) */
  color: string;
}

/**
 * Page 03 — Deepwater Abyss Atmosphere (Throat · Experience · Cyan #27B9FF):
 * ZERO sunlight from above, deep-sea creatures (squid, octopus, anglerfish headlight fish,
 * jellyfish, ray) drifting subtly downward toward the mysterious pulsing green (#31D879)
 * beacon glowing from Page 04 below. Strictly BEHIND content cards (z-[1..4]).
 */
export default function Page03DeepwaterScene({ color }: Page03DeepwaterSceneProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <WaterRipplesLayer color={color} intensity={0.55} />
      <MarineLifeLayer
        species={['squid', 'octopus', 'angler', 'jelly', 'ray']}
        accentColor={color}
        count={12}
        sizeRange={[14, 28]}
        opacityRange={[0.26, 0.56]}
        speed={0.68}
        downwardDrift={1.35}
        pullToBottomCenter
        bubbleCount={22}
      />
      <GlowingFloraLayer color={color} variant="deepwater" />

      {/* Mysterious Distant Green Light Beacon (#31D879 — seamlessly mirrored across the Page 03 -> 04 boundary) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 z-[4] w-[380px] sm:w-[540px] h-[120px]"
        style={{
          background:
            'radial-gradient(ellipse 50% 95% at 50% 100%, rgba(243, 232, 213, 0.30) 0%, rgba(49, 216, 121, 0.34) 22%, rgba(49, 216, 121, 0.10) 56%, transparent 82%)',
        }}
      />
    </div>
  );
}
