'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function SahasraraCrown({
  size = 124,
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
      {/* Outer Crown Violet Radiant Divine Aura */}
      <motion.div
        className="absolute inset-[-24px] rounded-full pointer-events-none"
        animate={{
          opacity: isHovered || isTransitioning ? 1 : 0.7,
          scale: isHovered ? [1, 1.2, 1] : [1, 1.08, 1],
        }}
        transition={{
          duration: isHovered ? 1.5 : 3.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background:
            'radial-gradient(circle, rgba(199, 125, 255, 0.65) 0%, rgba(120, 60, 220, 0.3) 50%, transparent 72%)',
          filter: 'blur(16px)',
        }}
      />

      {/* The Sacred SVG Mandala */}
      <svg
        viewBox="0 0 200 200"
        className="relative w-full h-full pointer-events-none"
        fill="none"
      >
        <defs>
          <linearGradient id="crownMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#F2DFFF" />
            <stop offset="55%" stopColor="#C77DFF" />
            <stop offset="85%" stopColor="#8A2BE2" />
            <stop offset="100%" stopColor="#FFD23F" />
          </linearGradient>

          <linearGradient id="crownFiligree" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FAF5FF" />
            <stop offset="50%" stopColor="#C77DFF" />
            <stop offset="100%" stopColor="#551282" />
          </linearGradient>

          <filter id="crownGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Multi-Tiered Thousand-Petaled Lotus (16 Primary + 16 Secondary Staggered) */}
        <g stroke="url(#crownMetallic)" strokeWidth="1.2" filter="url(#crownGlow)">
          {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map(
            (angle) => (
              <g key={angle} transform={`rotate(${angle} 100 100)`}>
                <path
                  d="M 100 12 C 112 36, 118 56, 100 76 C 82 56, 88 36, 100 12 Z"
                  fill="rgba(199, 125, 255, 0.22)"
                  stroke="url(#crownFiligree)"
                  strokeWidth="1.1"
                />
                <line x1="100" y1="16" x2="100" y2="72" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.8" />
              </g>
            )
          )}
          {[11.25, 33.75, 56.25, 78.75, 101.25, 123.75, 146.25, 168.75, 191.25, 213.75, 236.25, 258.75, 281.25, 303.75, 326.25, 348.75].map(
            (angle) => (
              <path
                key={angle}
                d="M 100 24 C 108 42, 112 58, 100 72 C 88 58, 92 42, 100 24 Z"
                fill="rgba(255, 210, 63, 0.15)"
                stroke="url(#crownFiligree)"
                strokeWidth="0.8"
                transform={`rotate(${angle} 100 100)`}
              />
            )
          )}
        </g>

        {/* Concentric Astronomical Rings & Dials */}
        <circle cx="100" cy="100" r="74" stroke="url(#crownMetallic)" strokeWidth="0.9" strokeDasharray="2 4" opacity="0.7" />
        <circle cx="100" cy="100" r="66" stroke="url(#crownFiligree)" strokeWidth="1.6" opacity="0.9" />
        <circle cx="100" cy="100" r="54" stroke="url(#crownMetallic)" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="46" fill="rgba(18, 4, 28, 0.88)" stroke="url(#crownFiligree)" strokeWidth="1.4" />

        {/* Central Sanskrit Sacred Seed Syllable ॐ (OM) */}
        <text
          x="100"
          y="108"
          textAnchor="middle"
          fontSize="26"
          fontFamily="serif"
          fontWeight="bold"
          fill="#FFFFFF"
          filter="drop-shadow(0 0 8px #C77DFF) drop-shadow(0 0 16px #FFD23F)"
        >
          ॐ
        </text>
      </svg>
    </motion.div>
  );
}
