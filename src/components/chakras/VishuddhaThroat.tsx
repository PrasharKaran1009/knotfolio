'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function VishuddhaThroat({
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
      {/* Outer Cyan-Blue Radiant Ether Aura */}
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
            'radial-gradient(circle, rgba(55, 183, 255, 0.6) 0%, rgba(20, 100, 220, 0.25) 50%, transparent 72%)',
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
          <linearGradient id="throatMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#D4F1FF" />
            <stop offset="55%" stopColor="#37B7FF" />
            <stop offset="85%" stopColor="#0077B6" />
            <stop offset="100%" stopColor="#FFD23F" />
          </linearGradient>

          <linearGradient id="throatFiligree" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EBF8FF" />
            <stop offset="50%" stopColor="#37B7FF" />
            <stop offset="100%" stopColor="#004770" />
          </linearGradient>

          <filter id="throatGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 16-Fold Outer Filigree Petals (22.5 deg spacing) */}
        <g stroke="url(#throatMetallic)" strokeWidth="1.2" filter="url(#throatGlow)">
          {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map(
            (angle) => (
              <g key={angle} transform={`rotate(${angle} 100 100)`}>
                <path
                  d="M 100 18 C 110 38, 114 58, 100 78 C 86 58, 90 38, 100 18 Z"
                  fill="rgba(55, 183, 255, 0.18)"
                  stroke="url(#throatFiligree)"
                  strokeWidth="1.1"
                />
                <line x1="100" y1="22" x2="100" y2="74" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.8" />
              </g>
            )
          )}
        </g>

        {/* Concentric Astronomical Rings & Dials */}
        <circle cx="100" cy="100" r="74" stroke="url(#throatMetallic)" strokeWidth="0.9" strokeDasharray="2 4" opacity="0.7" />
        <circle cx="100" cy="100" r="66" stroke="url(#throatFiligree)" strokeWidth="1.6" opacity="0.9" />
        <circle cx="100" cy="100" r="54" stroke="url(#throatMetallic)" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="46" fill="rgba(0, 16, 28, 0.85)" stroke="url(#throatFiligree)" strokeWidth="1.4" />

        {/* Central Sanskrit Sacred Seed Syllable हं (HAM) */}
        <text
          x="100"
          y="108"
          textAnchor="middle"
          fontSize="24"
          fontFamily="serif"
          fontWeight="bold"
          fill="#FFFFFF"
          filter="drop-shadow(0 0 6px #37B7FF) drop-shadow(0 0 14px #A8E1FF)"
        >
          हं
        </text>
      </svg>
    </motion.div>
  );
}
