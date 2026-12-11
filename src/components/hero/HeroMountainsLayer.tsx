import React from 'react';

/**
 * Modular Plane 1 (Far Horizon): Pure obsidian-monochrome volcanic mountain range & dark water.
 * Transparent upper sky allows the live IST Sun/Moon, flowing orange clouds, and birds/stars
 * to rise and pass authentically behind the peaks.
 */
export default function HeroMountainsLayer() {
  return (
    <div className="relative w-full h-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/obsidian/mountains_new.webp"
        alt=""
        className="w-full h-full object-cover object-center select-none"
        draggable={false}
      />
      {/* Seamless bottom fade into #080808 for clean transition into Section 01 */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #080808 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
