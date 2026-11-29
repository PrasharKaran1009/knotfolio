'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter } from 'next/navigation';
import { CHAKRAS, ChakraConfig } from '@/types/chakra';
import CosmicKnot from './CosmicKnot';
import ChakraYantraSun from './ChakraYantraSun';

export default function CosmicChakraWheel() {
  const router = useRouter();
  const [hoveredSunId, setHoveredSunId] = useState<string | null>(null);
  const [transitioningChakra, setTransitioningChakra] = useState<ChakraConfig | null>(null);
  const [transitionStage, setTransitionStage] = useState<'idle' | 'spinning' | 'expanding'>('idle');

  // Exact 7-Sun Orbital Wheel Positions matching the Concept Artwork
  // Radius from center knot: ~185px on desktop
  const wheelRadius = 185;

  // Angles in degrees matching concept.jpg:
  // Crown: -90 (12 o'clock)
  // Throat: -38.6 (top-right)
  // Heart: 12.8 (right)
  // Solar: 64.2 (bottom-right)
  // Sacral: 115.6 (bottom-left)
  // Root: 167 (left)
  // Third Eye: 218.4 (top-left)
  const chakraAngles: Record<string, number> = {
    crown: -90,
    throat: -38.6,
    heart: 12.8,
    solar: 64.2,
    sacral: 115.6,
    root: 167,
    thirdeye: 218.4,
  };

  const handleSunClick = (chakra: ChakraConfig) => {
    if (transitionStage !== 'idle') return;

    setTransitioningChakra(chakra);
    setTransitionStage('spinning');

    setTimeout(() => {
      setTransitionStage('expanding');
      setTimeout(() => {
        router.push(chakra.route);
      }, 550);
    }, 600);
  };

  return (
    <div className="relative flex items-center justify-center w-[460px] h-[460px] sm:w-[540px] sm:h-[540px] select-none">
      {/* Outer Dotted Orbital Circle connecting the 7 Suns */}
      <svg
        viewBox="0 0 500 500"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
      >
        <circle
          cx="250"
          cy="250"
          r={wheelRadius}
          fill="none"
          stroke="rgba(255, 255, 255, 0.25)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <circle
          cx="250"
          cy="250"
          r={wheelRadius + 28}
          fill="none"
          stroke="rgba(199, 125, 255, 0.15)"
          strokeWidth="0.8"
        />
      </svg>

      {/* Center 3D Metallic Cosmic Knot */}
      <CosmicKnot />

      {/* The 7 Chakra Yantra Suns in True Celestial Alignment */}
      {CHAKRAS.map((chakra) => {
        const angleDeg = chakraAngles[chakra.id] ?? 0;
        const angleRad = (angleDeg * Math.PI) / 180;
        const x = Math.cos(angleRad) * wheelRadius;
        const y = Math.sin(angleRad) * wheelRadius;

        const isHovered = hoveredSunId === chakra.id;
        const isTransitioning = transitioningChakra?.id === chakra.id;
        const isOtherDimmed = transitioningChakra !== null && !isTransitioning;

        return (
          <motion.div
            key={chakra.id}
            className="absolute z-20"
            style={{
              transform: `translate(${x}px, ${y}px)`,
            }}
          >
            <ChakraYantraSun
              chakra={chakra}
              isHovered={isHovered}
              isTransitioning={isTransitioning}
              isOtherDimmed={isOtherDimmed}
              onHover={(hovered) => setHoveredSunId(hovered ? chakra.id : null)}
              onClick={() => handleSunClick(chakra)}
            />
          </motion.div>
        );
      })}

      {/* Full-Screen Expanding Iris Disc on Selection */}
      <AnimatePresence>
        {transitionStage === 'expanding' && transitioningChakra && (
          <motion.div
            initial={{ scale: 0, opacity: 0.9 }}
            animate={{ scale: 75, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed rounded-full pointer-events-none z-50"
            style={{
              width: '50px',
              height: '50px',
              backgroundColor: transitioningChakra.color,
              boxShadow: `0 0 120px 60px ${transitioningChakra.color}`,
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
