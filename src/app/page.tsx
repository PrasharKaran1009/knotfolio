'use client';

import React from 'react';
import CosmicLandscape from '@/components/CosmicLandscape';
import SacredChakraWheel from '@/components/chakras/SacredChakraWheel';
import TransitionCard from '@/components/TransitionCard';
import ProjectCarouselPeek from '@/components/ProjectCarouselPeek';
import ProjectDocPeek from '@/components/ProjectDocPeek';

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-24 pb-8 px-6 sm:px-10">
      {/* Background Cosmic Terrain & Standing Traveler Silhouette */}
      <CosmicLandscape />

      {/* Main Canvas Body: The Sacred Rotating Chakra Mandalas Centerpiece */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-4">
        <div className="relative flex items-center justify-center">
          {/* Annotation Label (Left of the Wheel) */}
          <div className="hidden xl:block absolute -left-64 top-1/3 select-none pointer-events-none text-right">
            <h3 className="font-display italic text-lg text-chakra-crown/90">
              Sacred Chakra Mandalas
            </h3>
            <p className="text-xs font-mono text-cosmic-muted mt-0.5">
              (Celestial Geometric Wheel)
            </p>
            <div className="text-[11px] font-mono text-cosmic-muted/70 mt-2 space-y-0.5">
              <p>Hover: inspect sacred yantra</p>
              <p>Click: spin & expand geometric rings</p>
            </div>
            {/* Curved indicator trace */}
            <div className="w-16 h-8 border-b-2 border-r-2 border-chakra-crown/30 rounded-br-2xl ml-auto mt-1" />
          </div>

          {/* The Master Sacred Chakra Wheel: Center Knot + 7 Yantra Mandalas */}
          <SacredChakraWheel />
        </div>
      </div>

      {/* Floating HUD Panels Layout */}
      <div className="relative z-20 flex flex-col lg:flex-row items-end justify-between gap-6 pointer-events-none">
        {/* Bottom-Left Panel: Transition (Spin -> Expand -> Iris) */}
        <div className="w-full lg:w-auto">
          <TransitionCard />
        </div>

        {/* Right Stack: Dynamic Project Carousel + Project Documentation Preview */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-end gap-5 w-full lg:w-auto">
          {/* Floating 3D Project Carousel Peek */}
          <ProjectCarouselPeek />

          {/* Project Documentation Window Peek */}
          <ProjectDocPeek />
        </div>
      </div>
    </div>
  );
}
