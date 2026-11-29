'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function AnahataHeart({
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
      {/* Outer Emerald-Gold Radiant Aura */}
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
            'radial-gradient(circle, rgba(46, 229, 157, 0.6) 0%, rgba(20, 160, 100, 0.25) 50%, transparent 72%)',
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
          <linearGradient id="heartMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#C4FFDC" />
            <stop offset="55%" stopColor="#2EE59D" />
            <stop offset="85%" stopColor="#119C63" />
            <stop offset="100%" stopColor="#FFD23F" />
          </linearGradient>

          <linearGradient id="heartFiligree" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F0FFF5" />
            <stop offset="50%" stopColor="#2EE59D" />
            <stop offset="100%" stopColor="#0B5E39" />
          </linearGradient>

          <filter id="heartGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 12-Fold Outer Filigree Petals (30 deg spacing) */}
        <g stroke="url(#heartMetallic)" strokeWidth="1.3" filter="url(#heartGlow)">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 100 100)`}>
              <path
                d="M 100 16 C 112 40, 118 62, 100 82 C 82 62, 88 40, 100 16 Z"
                fill="rgba(46, 229, 157, 0.2)"
                stroke="url(#heartFiligree)"
                strokeWidth="1.2"
              />
              <path d="M 100 26 C 108 44, 112 58, 100 70 C 88 58, 92 44, 100 26 Z" strokeOpacity="0.75" strokeWidth="0.8" />
              <line x1="100" y1="20" x2="100" y2="78" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.85" />
            </g>
          ))}
        </g>

        {/* Concentric Astronomical Rings & Dials */}
        <circle cx="100" cy="100" r="74" stroke="url(#heartMetallic)" strokeWidth="0.9" strokeDasharray="2 4" opacity="0.7" />
        <circle cx="100" cy="100" r="66" stroke="url(#heartFiligree)" strokeWidth="1.6" opacity="0.9" />
        <circle cx="100" cy="100" r="54" stroke="url(#heartMetallic)" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="46" fill="rgba(0, 24, 12, 0.85)" stroke="url(#heartFiligree)" strokeWidth="1.4" />

        {/* Sacred Shatkona (Hexagram / Interlocking Triangles) */}
        <polygon
          points="100,72 124,114 76,114"
          stroke="url(#heartMetallic)"
          strokeWidth="1.5"
          fill="rgba(46, 229, 157, 0.2)"
        />
        <polygon
          points="100,128 76,86 124,86"
          stroke="url(#heartMetallic)"
          strokeWidth="1.5"
          fill="rgba(255, 210, 63, 0.15)"
        />

        {/* Central Sanskrit Sacred Seed Syllable यं (YAM) */}
        <text
          x="100"
          y="108"
          textAnchor="middle"
          fontSize="22"
          fontFamily="serif"
          fontWeight="bold"
          fill="#FFFFFF"
          filter="drop-shadow(0 0 6px #2EE59D) drop-shadow(0 0 12px #A3FFCE)"
        >
          यं
        </text>
      </svg>
    </motion.div>
  );
}
