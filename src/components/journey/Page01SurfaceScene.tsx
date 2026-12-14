'use client';

import React from 'react';
import {
  SunRaysLayer,
  MarineLifeLayer,
  GlowingFloraLayer,
  WaterRipplesLayer,
} from '@/components/reusable';

interface Page01SurfaceSceneProps {
  /** Section 01 Violet accent hex (#B85CFF) */
  color: string;
}

/**
 * Page 01 — Surface Water Atmosphere (Crown · Violet #B85CFF):
 * Pure background underwater layers strictly BEHIND content cards (z-[1..3]).
 */
export default function Page01SurfaceScene({ color }: Page01SurfaceSceneProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <SunRaysLayer color={color} intensity={0.9} />
      <WaterRipplesLayer color={color} intensity={0.85} />
      <MarineLifeLayer
        species={['minnow', 'koi']}
        accentColor={color}
        count={11}
        sizeRange={[9, 19]}
        opacityRange={[0.24, 0.50]}
        speed={0.95}
        bubbleCount={16}
      />
      <GlowingFloraLayer color={color} variant="surface" />
    </div>
  );
}
