'use client';

import React from 'react';
import {
  SunRaysLayer,
  MarineLifeLayer,
  GlowingFloraLayer,
  WaterRipplesLayer,
} from '@/components/reusable';

interface Page02MidwaterSceneProps {
  /** Section 02 Indigo accent hex (#625BFF) */
  color: string;
}

/**
 * Page 02 — Midwater Atmosphere (Third Eye · Foundations · Indigo #625BFF):
 * Dimmer upper sunlight, Indigo water ripples, jellyfish + schooling minnows + gliding ray,
 * and denser side-anchored midwater flora strictly BEHIND content cards (z-[1..3]).
 */
export default function Page02MidwaterScene({ color }: Page02MidwaterSceneProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <SunRaysLayer color={color} intensity={0.34} />
      <WaterRipplesLayer color={color} intensity={0.72} />
      <MarineLifeLayer
        species={['jelly', 'minnow', 'minnow', 'ray']}
        accentColor={color}
        count={13}
        sizeRange={[9, 24]}
        opacityRange={[0.24, 0.52]}
        speed={0.85}
        bubbleCount={20}
      />
      <GlowingFloraLayer color={color} variant="midwater" />
    </div>
  );
}
