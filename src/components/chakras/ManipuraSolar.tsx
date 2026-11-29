'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function ManipuraSolar({
  size = 110,
  isHovered = false,
  isTransitioning = false,
}: ChakraMandalaProps) {
  return (
    <motion.div
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
      animate={{
        scale: isTransitioning ? 1.4 : isHovered ? 1.15 : 1,
      }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {/* Outer Solar Radiant Golden Fire Aura */}
      <motion.div
        className="absolute inset-[-18px] rounded-full pointer-events-none"
        animate={{
          opacity: isHovered || isTransitioning ? 0.95 : 0.6,
          scale: isHovered ? [1, 1.15, 1] : [1, 1.05, 1],
        }}
        transition={{
          duration: isHovered ? 1.5 : 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background:
            'radial-gradient(circle, rgba(255, 210, 63, 0.5) 0%, rgba(255, 138, 61, 0.25) 45%, transparent 72%)',
          filter: 'blur(12px)',
        }}
      />

      {/* The Sacred SVG Mandala */}
      <svg
        viewBox="0 0 200 200"
        className="relative w-full h-full pointer-events-none"
        fill="none"
      >
        <defs>
          <linearGradient id="solarGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFD6" />
            <stop offset="35%" stopColor="#FFD23F" />
            <stop offset="70%" stopColor="#FFA62B" />
            <stop offset="100%" stopColor="#FF7A00" />
          </linearGradient>

          <radialGradient id="solarInnerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD23F" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#FF8A3D" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#07060F" stopOpacity="0" />
          </radialGradient>

          <filter id="solarFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 10-Fold Outer Filigree Lotus Petals (36 deg spacing) */}
        <g stroke="url(#solarGold)" strokeWidth="1.2" filter="url(#solarFilter)">
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 100 100)`}>
              <path
                d="M 100 18 C 114 42, 120 64, 100 84 C 80 64, 86 42, 100 18 Z"
                fill="rgba(255, 210, 63, 0.15)"
              />
              <line x1="100" y1="22" x2="100" y2="80" strokeOpacity="0.75" strokeWidth="0.8" />
              <path d="M 100 46 Q 110 56 114 68" strokeOpacity="0.5" strokeWidth="0.6" />
              <path d="M 100 46 Q 90 56 86 68" strokeOpacity="0.5" strokeWidth="0.6" />
            </g>
          ))}
        </g>

        {/* Concentric Dials & Radial Notches */}
        <circle cx="100" cy="100" r="75" stroke="url(#solarGold)" strokeWidth="1" strokeDasharray="2 4" opacity="0.6" />
        <circle cx="100" cy="100" r="68" stroke="url(#solarGold)" strokeWidth="1.5" opacity="0.85" />
        <circle cx="100" cy="100" r="56" fill="url(#solarInnerGlow)" stroke="url(#solarGold)" strokeWidth="1.2" />

        {/* Downward Pointing Agni / Fire Triangle (Manipura Fire Element) */}
        <polygon
          points="100,138 65,76 135,76"
          stroke="url(#solarGold)"
          strokeWidth="1.8"
          fill="rgba(255, 210, 63, 0.22)"
        />
        <polygon
          points="100,130 72,80 128,80"
          stroke="url(#solarGold)"
          strokeWidth="0.8"
          strokeDasharray="2 2"
          opacity="0.6"
        />

        {/* Inner Mini Triangle Inversion */}
        <polygon
          points="100,84 86,112 114,112"
          stroke="url(#solarGold)"
          strokeWidth="1"
          opacity="0.5"
        />

        {/* Central Solar Core Seed */}
        <circle cx="100" cy="98" r="4.5" fill="#FFFFD6" />
        <circle cx="100" cy="98" r="2" fill="#FFFFFF" />
      </svg>
    </motion.div>
  );
}
