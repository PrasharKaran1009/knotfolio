'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function MuladharaRoot({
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
      {/* Outer Fiery Crimson-Gold Aura Glow */}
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
            'radial-gradient(circle, rgba(255, 59, 78, 0.45) 0%, rgba(255, 138, 61, 0.25) 45%, transparent 72%)',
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
          {/* Crimson & Radiant Gold Gradients */}
          <linearGradient id="rootGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2A3" />
            <stop offset="30%" stopColor="#FFD23F" />
            <stop offset="70%" stopColor="#FF6B35" />
            <stop offset="100%" stopColor="#FF3B4E" />
          </linearGradient>

          <radialGradient id="rootInnerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF3B4E" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#FF6B35" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#07060F" stopOpacity="0" />
          </radialGradient>

          <filter id="rootFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer Filigree Lotus Petals (Rotated at 8 angles for rich layered look) */}
        <g stroke="url(#rootGold)" strokeWidth="1.2" filter="url(#rootFilter)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 100 100)`}>
              {/* Pointed Outer Petal */}
              <path
                d="M 100 15 C 115 45, 128 65, 100 85 C 72 65, 85 45, 100 15 Z"
                fill="rgba(255, 59, 78, 0.12)"
              />
              {/* Petal Spine and filigree lines */}
              <line x1="100" y1="20" x2="100" y2="78" strokeOpacity="0.7" strokeWidth="0.8" />
              <path d="M 100 45 Q 112 55 118 68" strokeOpacity="0.5" strokeWidth="0.6" />
              <path d="M 100 45 Q 88 55 82 68" strokeOpacity="0.5" strokeWidth="0.6" />
            </g>
          ))}
        </g>

        {/* Concentric Sacred Geometry Rings */}
        <circle cx="100" cy="100" r="76" stroke="url(#rootGold)" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
        <circle cx="100" cy="100" r="68" stroke="url(#rootGold)" strokeWidth="1.5" opacity="0.8" />
        <circle cx="100" cy="100" r="58" stroke="url(#rootGold)" strokeWidth="0.8" strokeDasharray="4 4" opacity="0.5" />
        <circle cx="100" cy="100" r="50" fill="url(#rootInnerGlow)" stroke="url(#rootGold)" strokeWidth="1.2" />

        {/* The Sacred Square (Bhupura / Earth Element of Muladhara) */}
        <rect
          x="72"
          y="72"
          width="56"
          height="56"
          stroke="url(#rootGold)"
          strokeWidth="1.6"
          fill="rgba(255, 59, 78, 0.2)"
        />
        <rect
          x="76"
          y="76"
          width="48"
          height="48"
          stroke="url(#rootGold)"
          strokeWidth="0.8"
          strokeDasharray="2 2"
          opacity="0.6"
        />

        {/* Inverted Sacred Triangle (Yoni / Shakti Seed) */}
        <polygon
          points="100,118 78,82 122,82"
          stroke="url(#rootGold)"
          strokeWidth="1.6"
          fill="rgba(255, 210, 63, 0.2)"
        />

        {/* Central Glowing Bindu Seed */}
        <circle cx="100" cy="98" r="4.5" fill="#FFF2A3" />
        <circle cx="100" cy="98" r="2" fill="#FFFFFF" />
      </svg>
    </motion.div>
  );
}
