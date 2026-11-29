'use client';

import React from 'react';
import { motion } from 'motion/react';

export default function SacredCenterKnot() {
  return (
    <div className="relative flex items-center justify-center w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] pointer-events-none select-none z-10">
      {/* Radiant Golden Center Core Aura */}
      <motion.div
        animate={{
          scale: [0.95, 1.08, 0.95],
          opacity: [0.65, 0.95, 0.65],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 210, 63, 0.5) 0%, rgba(255, 138, 61, 0.3) 40%, transparent 70%)',
        }}
      />

      {/* The Sacred Golden Knot & Dials SVG */}
      <svg
        viewBox="0 0 300 300"
        className="relative w-full h-full"
        fill="none"
      >
        <defs>
          {/* Golden Gradients */}
          <linearGradient id="centerKnotGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFEA" />
            <stop offset="25%" stopColor="#FFD23F" />
            <stop offset="60%" stopColor="#FFA62B" />
            <stop offset="100%" stopColor="#FF6B35" />
          </linearGradient>

          <filter id="centerGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Concentric Astronomical Rings & Dials */}
        <circle cx="150" cy="150" r="140" stroke="url(#centerKnotGold)" strokeWidth="0.8" strokeDasharray="3 5" opacity="0.4" />
        <circle cx="150" cy="150" r="126" stroke="url(#centerKnotGold)" strokeWidth="1.2" opacity="0.6" />
        <circle cx="150" cy="150" r="112" stroke="url(#centerKnotGold)" strokeWidth="0.75" strokeDasharray="6 6" opacity="0.5" />
        <circle cx="150" cy="150" r="98" stroke="url(#centerKnotGold)" strokeWidth="1.5" opacity="0.75" />
        <circle cx="150" cy="150" r="82" stroke="url(#centerKnotGold)" strokeWidth="0.8" strokeDasharray="2 3" opacity="0.6" />

        {/* Fine Astronomical Tick Marks around Ring (72 ticks) */}
        {Array.from({ length: 36 }).map((_, i) => (
          <line
            key={i}
            x1="150"
            y1="26"
            x2="150"
            y2={i % 3 === 0 ? "32" : "29"}
            stroke="url(#centerKnotGold)"
            strokeWidth={i % 3 === 0 ? "1" : "0.6"}
            opacity={i % 3 === 0 ? "0.8" : "0.4"}
            transform={`rotate(${i * 10} 150 150)`}
          />
        ))}

        {/* The 4-Lobed Golden Sacred Knot (continuous interlocking loops) */}
        <g stroke="url(#centerKnotGold)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#centerGlow)">
          {/* Loop 1: Top-to-Bottom Lobes */}
          <path
            d="M 150 82 C 185 82, 195 130, 150 150 C 105 170, 115 218, 150 218 C 185 218, 195 170, 150 150 C 105 130, 115 82, 150 82 Z"
            fill="none"
            opacity="0.95"
          />

          {/* Loop 2: Left-to-Right Lobes */}
          <path
            d="M 82 150 C 82 115, 130 105, 150 150 C 170 195, 218 185, 218 150 C 218 115, 170 105, 150 150 C 130 195, 82 185, 82 150 Z"
            fill="none"
            opacity="0.95"
          />

          {/* Specular Center White Filament Line */}
          <path
            d="M 150 85 C 182 85, 190 128, 150 150 C 110 172, 118 215, 150 215 C 182 215, 190 172, 150 150 C 110 128, 118 85, 150 85 Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            opacity="0.75"
          />
        </g>

        {/* Center Hotspot Bindu */}
        <circle cx="150" cy="150" r="6" fill="#FFFFEA" />
        <circle cx="150" cy="150" r="3" fill="#FFFFFF" />
      </svg>
    </div>
  );
}
