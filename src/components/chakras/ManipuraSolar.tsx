'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function ManipuraSolar({
  size = 118,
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
      {/* Outer Solar Gold Radiant Aura */}
      <motion.div
        className="absolute inset-[-20px] rounded-full pointer-events-none"
        animate={{
          opacity: isHovered || isTransitioning ? 1 : 0.65,
          scale: isHovered ? [1, 1.18, 1] : [1, 1.06, 1],
        }}
        transition={{
          duration: isHovered ? 1.5 : 3.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background:
            'radial-gradient(circle, rgba(255, 210, 63, 0.6) 0%, rgba(255, 140, 20, 0.25) 50%, transparent 72%)',
          filter: 'blur(14px)',
        }}
      />

      {/* The Sacred SVG Mandala */}
      <svg
        viewBox="0 0 200 200"
        className="relative w-full h-full pointer-events-none"
        fill="none"
      >
        <defs>
          <linearGradient id="solarMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#FFFFB8" />
            <stop offset="55%" stopColor="#FFD23F" />
            <stop offset="85%" stopColor="#FF9900" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>

          <linearGradient id="solarFiligree" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFEA" />
            <stop offset="50%" stopColor="#FFD23F" />
            <stop offset="100%" stopColor="#B36B00" />
          </linearGradient>

          <filter id="solarGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 10-Fold Outer Filigree Petals (36 deg spacing) */}
        <g stroke="url(#solarMetallic)" strokeWidth="1.3" filter="url(#solarGlow)">
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 100 100)`}>
              <path
                d="M 100 16 C 114 42, 120 64, 100 84 C 80 64, 86 42, 100 16 Z"
                fill="rgba(255, 210, 63, 0.2)"
                stroke="url(#solarFiligree)"
                strokeWidth="1.2"
              />
              <path d="M 100 26 C 108 44, 112 58, 100 72 C 88 58, 92 44, 100 26 Z" strokeOpacity="0.75" strokeWidth="0.8" />
              <line x1="100" y1="20" x2="100" y2="80" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.85" />
            </g>
          ))}
        </g>

        {/* Concentric Astronomical Rings & Dials */}
        <circle cx="100" cy="100" r="74" stroke="url(#solarMetallic)" strokeWidth="0.9" strokeDasharray="2 4" opacity="0.7" />
        <circle cx="100" cy="100" r="66" stroke="url(#solarFiligree)" strokeWidth="1.6" opacity="0.9" />
        <circle cx="100" cy="100" r="54" stroke="url(#solarMetallic)" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="46" fill="rgba(24, 16, 0, 0.85)" stroke="url(#solarFiligree)" strokeWidth="1.4" />

        {/* Downward Pointing Agni Fire Triangle (Manipura) */}
        <polygon
          points="100,132 68,78 132,78"
          stroke="url(#solarMetallic)"
          strokeWidth="1.8"
          fill="rgba(255, 210, 63, 0.25)"
        />

        {/* Central Sanskrit Sacred Seed Syllable रं (RAM) */}
        <text
          x="100"
          y="106"
          textAnchor="middle"
          fontSize="22"
          fontFamily="serif"
          fontWeight="bold"
          fill="#FFFFFF"
          filter="drop-shadow(0 0 6px #FFD23F) drop-shadow(0 0 12px #FFA62B)"
        >
          रं
        </text>
      </svg>
    </motion.div>
  );
}
