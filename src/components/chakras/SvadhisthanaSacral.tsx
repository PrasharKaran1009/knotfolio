'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function SvadhisthanaSacral({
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
      {/* Outer Fiery Amber Radiant Aura */}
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
            'radial-gradient(circle, rgba(255, 125, 30, 0.6) 0%, rgba(255, 190, 45, 0.25) 50%, transparent 72%)',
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
          <linearGradient id="sacralMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#FFE08A" />
            <stop offset="55%" stopColor="#FF8A3D" />
            <stop offset="85%" stopColor="#E05000" />
            <stop offset="100%" stopColor="#FFD23F" />
          </linearGradient>

          <linearGradient id="sacralFiligree" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF7D6" />
            <stop offset="50%" stopColor="#FFA24C" />
            <stop offset="100%" stopColor="#943200" />
          </linearGradient>

          <filter id="sacralGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 6-Fold Outer Filigree Petals (Primary & Staggered Secondary) */}
        <g stroke="url(#sacralMetallic)" strokeWidth="1.3" filter="url(#sacralGlow)">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 100 100)`}>
              <path
                d="M 100 14 C 122 42, 130 66, 100 86 C 70 66, 78 42, 100 14 Z"
                fill="rgba(255, 125, 30, 0.22)"
                stroke="url(#sacralFiligree)"
                strokeWidth="1.2"
              />
              <path d="M 100 24 C 112 44, 116 60, 100 74 C 84 60, 88 44, 100 24 Z" strokeOpacity="0.75" strokeWidth="0.8" />
              <line x1="100" y1="18" x2="100" y2="82" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.85" />
            </g>
          ))}
          {/* 6 Offset Intermediate Petals */}
          {[30, 90, 150, 210, 270, 330].map((angle) => (
            <path
              key={angle}
              d="M 100 28 C 114 48, 118 64, 100 78 C 82 64, 86 48, 100 28 Z"
              stroke="url(#sacralFiligree)"
              strokeWidth="0.9"
              fill="rgba(255, 190, 45, 0.15)"
              transform={`rotate(${angle} 100 100)`}
            />
          ))}
        </g>

        {/* Concentric Astronomical Rings & Dials */}
        <circle cx="100" cy="100" r="74" stroke="url(#sacralMetallic)" strokeWidth="0.9" strokeDasharray="2 4" opacity="0.7" />
        <circle cx="100" cy="100" r="66" stroke="url(#sacralFiligree)" strokeWidth="1.6" opacity="0.9" />
        <circle cx="100" cy="100" r="54" stroke="url(#sacralMetallic)" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="46" fill="rgba(24, 8, 0, 0.85)" stroke="url(#sacralFiligree)" strokeWidth="1.4" />

        {/* Crescent Moon (Water Element of Svadhisthana) */}
        <path
          d="M 76 100 A 24 24 0 1 0 124 100 A 18 18 0 1 1 76 100 Z"
          fill="rgba(255, 240, 180, 0.25)"
          stroke="url(#sacralMetallic)"
          strokeWidth="1.4"
        />

        {/* Central Sanskrit Sacred Seed Syllable वं (VAM) */}
        <text
          x="100"
          y="108"
          textAnchor="middle"
          fontSize="22"
          fontFamily="serif"
          fontWeight="bold"
          fill="#FFFFFF"
          filter="drop-shadow(0 0 6px #FF8A3D) drop-shadow(0 0 12px #FFD23F)"
        >
          वं
        </text>
      </svg>
    </motion.div>
  );
}
