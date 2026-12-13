import React from 'react';

interface HeroMountainsLayerProps {
  /** True at night -> subtly softens bright dock lantern glare */
  isNight?: boolean;
}

/**
 * Modular Plane 1 (Far Horizon): Isolated Mountain Lake Dock Scene.
 */
export default function HeroMountainsLayer({ isNight = false }: HeroMountainsLayerProps) {
  return (
    <div className="relative w-full h-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/obsidian/Isolated Mountain Lake Dock Scene.svg"
        alt=""
        className="w-full h-full object-cover object-[4%_60%] sm:object-center select-none transition-[filter] duration-700"
        style={{
          filter: isNight ? 'brightness(0.86) contrast(1.03)' : 'brightness(0.95)',
        }}
        draggable={false}
      />

      {/* Targeted subtle lantern glare softener over the dock posts (wider on phone where dock fills lower frame) */}
      <div
        aria-hidden="true"
        className="absolute left-0 bottom-[6%] w-[82%] sm:w-[30%] h-[24%] sm:h-[26%] pointer-events-none transition-opacity duration-700"
        style={{
          opacity: isNight ? 0.52 : 0.22,
          background:
            'radial-gradient(ellipse at 45% 58%, rgba(8, 8, 10, 0.78) 0%, rgba(8, 8, 10, 0.42) 48%, transparent 78%)',
        }}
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
