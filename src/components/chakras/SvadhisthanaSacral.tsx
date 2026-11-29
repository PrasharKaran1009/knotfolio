'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function SvadhisthanaSacral({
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
      {/* Outer Amber-Gold Radiant Aura */}
      <motion.div
        className="absolute inset-[-18px] rounded-full pointer-events-none"
        animate={{
          opacity: isHovered || isTransitioning ? 0.95 : 0.55,
          scale: isHovered ? [1, 1.15, 1] : [1, 1.05, 1],
        }}
        transition={{
          duration: isHovered ? 1.5 : 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background:
            'radial-gradient(circle, rgba(255, 138, 61, 0.45) 0%, rgba(255, 210, 63, 0.25) 45%, transparent 72%)',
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
          <linearGradient id="sacralGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4B8" />
            <stop offset="35%" stopColor="#FFD23F" />
            <stop offset="70%" stopColor="#FF8A3D" />
            <stop offset="100%" stopColor="#FF5412" />
          </linearGradient>

          <radialGradient id="sacralInnerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF8A3D" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#FFD23F" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#07060F" stopOpacity="0" />
          </radialGradient>

          <filter id="sacralFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 6-Fold Outer Filigree Lotus Petals */}
        <g stroke="url(#sacralGold)" strokeWidth="1.2" filter="url(#sacralFilter)">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 100 100)`}>
              {/* Primary Petal */}
              <path
                d="M 100 16 C 122 45, 130 68, 100 86 C 70 68, 78 45, 100 16 Z"
                fill="rgba(255, 138, 61, 0.15)"
              />
              {/* Petal Ribs */}
              <line x1="100" y1="22" x2="100" y2="82" strokeOpacity="0.7" strokeWidth="0.8" />
              <path d="M 100 48 Q 115 58 120 72" strokeOpacity="0.5" strokeWidth="0.6" />
              <path d="M 100 48 Q 85 58 80 72" strokeOpacity="0.5" strokeWidth="0.6" />
            </g>
          ))}
          {/* Secondary Nested Inner Petals (offset by 30 deg) */}
          {[30, 90, 150, 210, 270, 330].map((angle) => (
            <path
              key={angle}
              d="M 100 32 C 114 54, 118 70, 100 82 C 82 70, 86 54, 100 32 Z"
              strokeOpacity="0.6"
              strokeWidth="0.8"
              fill="rgba(255, 210, 63, 0.1)"
              transform={`rotate(${angle} 100 100)`}
            />
          ))}
        </g>

        {/* Concentric Rings */}
        <circle cx="100" cy="100" r="74" stroke="url(#sacralGold)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="66" stroke="url(#sacralGold)" strokeWidth="1.5" opacity="0.85" />
        <circle cx="100" cy="100" r="54" fill="url(#sacralInnerGlow)" stroke="url(#sacralGold)" strokeWidth="1.2" />

        {/* The Sacred Crescent Moon (Water Element of Svadhisthana) */}
        <path
          d="M 74 100 A 28 28 0 1 0 126 100 A 22 22 0 1 1 74 100 Z"
          fill="rgba(255, 244, 184, 0.25)"
          stroke="url(#sacralGold)"
          strokeWidth="1.4"
        />

        {/* Central Sanskrit Seed / Bindu */}
        <circle cx="100" cy="100" r="7" stroke="url(#sacralGold)" strokeWidth="1" opacity="0.7" />
        <circle cx="100" cy="100" r="3.5" fill="#FFF4B8" />
      </svg>
    </motion.div>
  );
}
