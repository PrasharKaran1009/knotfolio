'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function AnahataHeart({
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
      {/* Outer Emerald-Gold Radiant Aura */}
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
            'radial-gradient(circle, rgba(46, 229, 157, 0.45) 0%, rgba(255, 210, 63, 0.25) 45%, transparent 72%)',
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
          <linearGradient id="heartGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E2FFE8" />
            <stop offset="35%" stopColor="#2EE59D" />
            <stop offset="70%" stopColor="#FFD23F" />
            <stop offset="100%" stopColor="#1DB97D" />
          </linearGradient>

          <radialGradient id="heartInnerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2EE59D" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#FFD23F" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#07060F" stopOpacity="0" />
          </radialGradient>

          <filter id="heartFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 12-Fold Outer Filigree Lotus Petals (30 deg spacing) */}
        <g stroke="url(#heartGold)" strokeWidth="1.2" filter="url(#heartFilter)">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 100 100)`}>
              <path
                d="M 100 18 C 112 40, 118 62, 100 82 C 82 62, 88 40, 100 18 Z"
                fill="rgba(46, 229, 157, 0.12)"
              />
              <line x1="100" y1="22" x2="100" y2="78" strokeOpacity="0.75" strokeWidth="0.8" />
              <path d="M 100 44 Q 108 54 112 65" strokeOpacity="0.5" strokeWidth="0.6" />
              <path d="M 100 44 Q 92 54 88 65" strokeOpacity="0.5" strokeWidth="0.6" />
            </g>
          ))}
        </g>

        {/* Concentric Celestial Dials */}
        <circle cx="100" cy="100" r="74" stroke="url(#heartGold)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="66" stroke="url(#heartGold)" strokeWidth="1.5" opacity="0.85" />
        <circle cx="100" cy="100" r="54" fill="url(#heartInnerGlow)" stroke="url(#heartGold)" strokeWidth="1.2" />

        {/* Sacred Shatkona (Hexagram / Interlocking Up & Down Triangles) */}
        {/* Upward Triangle (Shiva / Divine Masculine / Fire) */}
        <polygon
          points="100,68 128,116 72,116"
          stroke="url(#heartGold)"
          strokeWidth="1.8"
          fill="rgba(46, 229, 157, 0.2)"
        />
        {/* Downward Triangle (Shakti / Divine Feminine / Water) */}
        <polygon
          points="100,132 72,84 128,84"
          stroke="url(#heartGold)"
          strokeWidth="1.8"
          fill="rgba(255, 210, 63, 0.2)"
        />

        {/* Central Luminous Heart Bindu */}
        <circle cx="100" cy="100" r="5" fill="#E2FFE8" />
        <circle cx="100" cy="100" r="2.5" fill="#FFFFFF" />
      </svg>
    </motion.div>
  );
}
