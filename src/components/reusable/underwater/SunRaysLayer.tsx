import React from 'react';

export interface SunRaysLayerProps {
  /** Active section 10% accent hex (e.g. #B85CFF Violet on Page 01, #625BFF Indigo on Page 02) */
  color?: string;
  /** Ray brightness multiplier (0..1): ~0.9 on Page 01 Surface, ~0.35 on Page 02 Midwater */
  intensity?: number;
}

/**
 * Reusable Pure-CSS Underwater Sunlight Rays & Surface Caustic Shimmer (0% JS CPU, 0 blur filters).
 * Strictly sits behind content cards (z-[1]).
 */
export default function SunRaysLayer({
  color = '#B85CFF',
  intensity = 0.85,
}: SunRaysLayerProps) {
  const clamped = Math.max(0, Math.min(1, intensity));
  if (clamped <= 0.01) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[76%] overflow-hidden select-none z-[1]"
      style={{ opacity: clamped }}
    >
      {/* Top underwater surface light caustic band */}
      <div
        className="absolute inset-x-0 top-0 h-32"
        style={{
          background: `radial-gradient(ellipse 80% 100% at 38% 0%, ${color}2e 0%, rgba(243, 232, 213, 0.08) 38%, transparent 78%)`,
        }}
      />

      {/* Angled Volumetric Sunlight Shafts descending through the surface */}
      <div
        className="absolute -inset-x-12 -top-10 bottom-0 animate-ray-sway"
        style={{
          background: `linear-gradient(108deg,
            transparent 10%,
            ${color}16 17%,
            rgba(243, 232, 213, 0.07) 20%,
            transparent 27%,
            transparent 36%,
            ${color}1d 44%,
            rgba(243, 232, 213, 0.08) 47%,
            transparent 55%,
            transparent 66%,
            ${color}14 73%,
            transparent 82%
          )`,
          maskImage: 'linear-gradient(to bottom, black 0%, rgba(0,0,0,0.65) 55%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, rgba(0,0,0,0.65) 55%, transparent 100%)',
        }}
      />
    </div>
  );
}
