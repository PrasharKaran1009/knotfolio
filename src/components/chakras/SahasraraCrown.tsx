'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function SahasraraCrown({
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
      {/* Outer Crown Violet-Gold Divine Corona Aura */}
      <motion.div
        className="absolute inset-[-20px] rounded-full pointer-events-none"
        animate={{
          opacity: isHovered || isTransitioning ? 1 : 0.65,
          scale: isHovered ? [1, 1.18, 1] : [1, 1.06, 1],
        }}
        transition={{
          duration: isHovered ? 1.5 : 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background:
            'radial-gradient(circle, rgba(199, 125, 255, 0.5) 0%, rgba(255, 210, 63, 0.28) 45%, transparent 72%)',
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
          <linearGradient id="crownGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#E9D4FF" />
            <stop offset="65%" stopColor="#C77DFF" />
            <stop offset="100%" stopColor="#FFD23F" />
          </linearGradient>

          <radialGradient id="crownInnerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C77DFF" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#7B6CFF" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#07060F" stopOpacity="0" />
          </radialGradient>

          <filter id="crownFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Dense Multi-Tiered Thousand-Petaled Lotus (Outer Tier: 16 Petals) */}
        <g stroke="url(#crownGold)" strokeWidth="1.1" filter="url(#crownFilter)">
          {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map(
            (angle) => (
              <g key={angle} transform={`rotate(${angle} 100 100)`}>
                {/* Outer Petal Point */}
                <path
                  d="M 100 12 C 112 34, 118 54, 100 74 C 82 54, 88 34, 100 12 Z"
                  fill="rgba(199, 125, 255, 0.14)"
                />
                <line x1="100" y1="16" x2="100" y2="70" strokeOpacity="0.7" strokeWidth="0.7" />
              </g>
            )
          )}

          {/* Inner Tier: 16 Secondary Staggered Petals */}
          {[11.25, 33.75, 56.25, 78.75, 101.25, 123.75, 146.25, 168.75, 191.25, 213.75, 236.25, 258.75, 281.25, 303.75, 326.25, 348.75].map(
            (angle) => (
              <path
                key={angle}
                d="M 100 24 C 108 42, 112 58, 100 72 C 88 58, 92 42, 100 24 Z"
                fill="rgba(255, 210, 63, 0.1)"
                strokeOpacity="0.6"
                strokeWidth="0.8"
                transform={`rotate(${angle} 100 100)`}
              />
            )
          )}
        </g>

        {/* Concentric Celestial Rings & Rays */}
        <circle cx="100" cy="100" r="76" stroke="url(#crownGold)" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="68" stroke="url(#crownGold)" strokeWidth="1.5" opacity="0.85" />
        <circle cx="100" cy="100" r="56" fill="url(#crownInnerGlow)" stroke="url(#crownGold)" strokeWidth="1.2" />

        {/* Inner Floral Rosette Ring */}
        <circle cx="100" cy="100" r="44" stroke="url(#crownGold)" strokeWidth="1" strokeDasharray="2 4" opacity="0.7" />

        {/* Central Sacred Sanskrit Glyph ॐ (OM / Creation / Consciousness) */}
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
