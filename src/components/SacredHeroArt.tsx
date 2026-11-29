'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import ChakraInteractiveOverlay, { ChakraNode } from './ChakraInteractiveOverlay';

export default function SacredHeroArt() {
  const [selectedChakra, setSelectedChakra] = useState<ChakraNode | null>(null);

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden flex items-center justify-center bg-[#040308] select-none">
      {/* 
        Full-Screen Viewport Cover Stage:
        Forces the 3671x1541 cosmic background to COVER 100% of the viewport.
        Using direct CSS viewport units max(100vw, 238.222vh) and max(100vh, 41.978vw)
        guarantees zero letterboxing and zero black bars on any display.
        Extra width or height bleeds off-screen symmetrically from the center.
      */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center shrink-0"
        style={{
          width: 'max(100vw, 238.222vh)',
          height: 'max(100vh, 41.978vw)',
          aspectRatio: '3671 / 1541',
        }}
      >
        {/* 1. The Extended 3671x1541 Cosmic Background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assests/hero/knotfolio_cosmic_background_3671x1541.png"
          alt="Knotfolio Cosmic Sacred Geometry Background"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          draggable={false}
        />

        {/* 2. The Luminous Mist Silhouette — Locked to Background Geometry */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-[12.85%] pointer-events-none flex items-center justify-center z-10"
          style={{
            width: '45.57%', // (1673 / 3671) exact ratio matching floor starburst & heart axis
          }}
        >
          {/* Subtle 6-second breathing motion */}
          <motion.div
            animate={{
              scale: selectedChakra ? 0.94 : [1, 1.015, 1],
              opacity: selectedChakra ? 0.15 : [0.94, 1, 0.94],
            }}
            transition={{
              duration: selectedChakra ? 0.6 : 6,
              repeat: selectedChakra ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            className="w-full flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assests/hero/silhouette.png"
              alt="Ethereal Mist Meditator"
              className="w-full h-auto object-contain filter drop-shadow-[0_0_28px_rgba(255,255,255,0.32)] select-none"
              draggable={false}
            />
          </motion.div>
        </div>

        {/* 3. The 7 Sacred Chakra Interactive Mandalas Layer */}
        <ChakraInteractiveOverlay
          selectedChakraId={selectedChakra?.id ?? null}
          onSelectChakra={(chakra) => setSelectedChakra(chakra)}
        />
      </div>
    </div>
  );
}
