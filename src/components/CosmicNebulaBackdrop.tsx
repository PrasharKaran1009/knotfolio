import React from 'react';

/**
 * Pure CSS Multi-Plane Drifting Deep-Space Nebula Backdrop.
 * Zero WebGL context, zero requestAnimationFrame loop, zero CSS blur filters.
 * Runs at 60fps on CPU-only / integrated-graphics PCs.
 */
export default function CosmicNebulaBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0 bg-[#040308]"
    >
      {/* Cloud Plane 1: Deep Midnight Indigo Swell */}
      <div
        className="absolute -inset-[12%] animate-nebula-a"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 24% 32%, rgba(44, 30, 88, 0.34) 0%, rgba(20, 14, 46, 0.14) 45%, transparent 72%), radial-gradient(ellipse 50% 42% at 78% 68%, rgba(56, 34, 96, 0.28) 0%, rgba(22, 14, 48, 0.12) 48%, transparent 74%)',
        }}
      />

      {/* Cloud Plane 2: Subtle Ethereal Violet & Starlight Dust */}
      <div
        className="absolute -inset-[12%] animate-nebula-b"
        style={{
          background:
            'radial-gradient(ellipse 46% 38% at 72% 24%, rgba(36, 48, 96, 0.24) 0%, rgba(18, 22, 52, 0.08) 50%, transparent 74%), radial-gradient(ellipse 48% 40% at 30% 76%, rgba(64, 38, 108, 0.22) 0%, rgba(22, 16, 48, 0.08) 46%, transparent 72%)',
        }}
      />

      {/* Center Serene Depth Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(72, 52, 118, 0.16) 0%, rgba(14, 11, 28, 0.12) 45%, rgba(4, 3, 8, 0.72) 100%)',
        }}
      />
    </div>
  );
}
