'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function VishuddhaThroat({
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
      {/* Outer Cyan-Gold Radiant Ether Aura */}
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
            'radial-gradient(circle, rgba(55, 183, 255, 0.45) 0%, rgba(255, 210, 63, 0.25) 45%, transparent 72%)',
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
          <linearGradient id="throatGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6F7FF" />
            <stop offset="35%" stopColor="#37B7FF" />
            <stop offset="70%" stopColor="#FFD23F" />
            <stop offset="100%" stopColor="#008CE5" />
          </linearGradient>

          <radialGradient id="throatInnerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#37B7FF" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#FFD23F" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#07060F" stopOpacity="0" />
          </radialGradient>

          <filter id="throatFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 16-Fold Outer Filigree Lotus Petals (22.5 deg spacing) */}
        <g stroke="url(#throatGold)" strokeWidth="1.1" filter="url(#throatFilter)">
          {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map(
            (angle) => (
              <g key={angle} transform={`rotate(${angle} 100 100)`}>
                <path
                  d="M 100 20 C 110 38, 114 58, 100 78 C 86 58, 90 38, 100 20 Z"
                  fill="rgba(55, 183, 255, 0.12)"
                />
                <line x1="100" y1="24" x2="100" y2="74" strokeOpacity="0.75" strokeWidth="0.7" />
              </g>
            )
          )}
        </g>

        {/* Concentric Astronomical Rings & Tick Dials */}
        <circle cx="100" cy="100" r="74" stroke="url(#throatGold)" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
        <circle cx="100" cy="100" r="66" stroke="url(#throatGold)" strokeWidth="1.5" opacity="0.85" />
        <circle cx="100" cy="100" r="54" fill="url(#throatInnerGlow)" stroke="url(#throatGold)" strokeWidth="1.2" />

        {/* Inverted Triangle inside Circle (Akasha / Space Yantra) */}
        <circle cx="100" cy="100" r="32" stroke="url(#throatGold)" strokeWidth="1.4" opacity="0.9" />
        <polygon
          points="100,126 74,80 126,80"
          stroke="url(#throatGold)"
          strokeWidth="1.4"
          fill="rgba(55, 183, 255, 0.2)"
        />

        {/* Central Sanskrit Sacred Seed Syllable हं (HAM) Representation */}
        <text
          x="100"
          y="107"
          textAnchor="middle"
          fontSize="24"
          fontFamily="serif"
          fontWeight="bold"
          fill="#FFFFFF"
          filter="drop-shadow(0 0 6px #37B7FF)"
        >
          हं
        </text>
      </svg>
    </motion.div>
  );
}
