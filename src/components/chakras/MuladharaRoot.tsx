'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function MuladharaRoot({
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
      {/* Outer Crimson Neon Radiant Aura */}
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
            'radial-gradient(circle, rgba(255, 45, 65, 0.6) 0%, rgba(255, 90, 45, 0.25) 50%, transparent 72%)',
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
          {/* Metallic Specular Crimson & Gold Gradients */}
          <linearGradient id="rootMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="20%" stopColor="#FF8A8A" />
            <stop offset="50%" stopColor="#FF2A42" />
            <stop offset="80%" stopColor="#C4001A" />
            <stop offset="100%" stopColor="#FFD23F" />
          </linearGradient>

          <linearGradient id="rootFiligree" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF4D0" />
            <stop offset="50%" stopColor="#FF3B4E" />
            <stop offset="100%" stopColor="#8A000F" />
          </linearGradient>

          <filter id="rootGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 8-Tiered Pointed Outer Petals with Metallic Ribs */}
        <g stroke="url(#rootMetallic)" strokeWidth="1.3" filter="url(#rootGlow)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 100 100)`}>
              {/* Petal Outer Shell */}
              <path
                d="M 100 14 C 118 42, 126 66, 100 86 C 74 66, 82 42, 100 14 Z"
                fill="rgba(255, 42, 66, 0.22)"
                stroke="url(#rootFiligree)"
                strokeWidth="1.2"
              />
              {/* Inner Petal Filigree */}
              <path d="M 100 24 C 110 44, 114 60, 100 74 C 86 60, 90 44, 100 24 Z" strokeOpacity="0.7" strokeWidth="0.8" />
              <line x1="100" y1="20" x2="100" y2="82" strokeOpacity="0.8" strokeWidth="1" stroke="#FFFFFF" />
            </g>
          ))}
        </g>

        {/* Concentric Astronomical Rings & Dials */}
        <circle cx="100" cy="100" r="74" stroke="url(#rootMetallic)" strokeWidth="0.9" strokeDasharray="2 4" opacity="0.7" />
        <circle cx="100" cy="100" r="66" stroke="url(#rootFiligree)" strokeWidth="1.6" opacity="0.9" />
        <circle cx="100" cy="100" r="54" stroke="url(#rootMetallic)" strokeWidth="1.1" strokeDasharray="4 4" opacity="0.6" />
        <circle cx="100" cy="100" r="46" fill="rgba(20, 0, 4, 0.85)" stroke="url(#rootFiligree)" strokeWidth="1.4" />

        {/* The Sacred Square (Bhupura / Earth Element) */}
        <rect
          x="72"
          y="72"
          width="56"
          height="56"
          stroke="url(#rootMetallic)"
          strokeWidth="1.6"
          fill="rgba(255, 42, 66, 0.25)"
        />
        <rect
          x="76"
          y="76"
          width="48"
          height="48"
          stroke="url(#rootFiligree)"
          strokeWidth="0.8"
          strokeDasharray="2 2"
          opacity="0.7"
        />

        {/* Central Sanskrit Sacred Seed Syllable लं (LAM) or Root Seed */}
        <text
          x="100"
          y="108"
          textAnchor="middle"
          fontSize="22"
          fontFamily="serif"
          fontWeight="bold"
          fill="#FFFFFF"
          filter="drop-shadow(0 0 6px #FF2A42) drop-shadow(0 0 12px #FFD23F)"
        >
          लं
        </text>
      </svg>
    </motion.div>
  );
}
