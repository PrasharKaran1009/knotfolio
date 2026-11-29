'use client';

import React from 'react';
import SacredHeroArt from '@/components/SacredHeroArt';

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-[#040308] overflow-hidden select-none">
      {/* Full Window Immersive Stage */}
      <SacredHeroArt />
    </div>
  );
}
