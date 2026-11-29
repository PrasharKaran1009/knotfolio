'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function AjnaThirdEye({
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
      {/* Outer Indigo-Blue Mystic Aura */}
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
            'radial-gradient(circle, rgba(123, 108, 255, 0.6) 0%, rgba(50, 40, 180, 0.25) 50%, transparent 72%)',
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
          <linearGradient id="ajnaMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#E0DBFF" />
            <stop offset="55%" stopColor="#7B6CFF" />
            <stop offset="85%" stopColor="#3F2EB8" />
            <stop offset="100%" stopColor="#FFD23F" />
          </linearGradient>

          <linearGradient id="ajnaFiligree" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5F3FF" />
            <stop offset="50%" stopColor="#7B6CFF" />
            <stop offset="100%" stopColor="#25167A" />
          </linearGradient>

          <filter id="ajnaGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 2 Wide Celestial Winged Petals forming the Cosmic Eye */}
        <g stroke="url(#ajnaMetallic)" strokeWidth="1.3" filter="url(#ajnaGlow)">
          {/* Left Wing */}
          <path
            d="M 64 100 C 12 65, 8 135, 64 100 Z"
            fill="rgba(123, 108, 255, 0.22)"
            stroke="url(#ajnaFiligree)"
            strokeWidth="1.2"
          />
          <path d="M 64 100 C 24 78, 20 122, 64 100" strokeWidth="0.8" opacity="0.8" />
          <line x1="15" y1="100" x2="64" y2="100" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.85" />

          {/* Right Wing */}
          <path
            d="M 136 100 C 188 65, 192 135, 136 100 Z"
            fill="rgba(123, 108, 255, 0.22)"
            stroke="url(#ajnaFiligree)"
            strokeWidth="1.2"
          />
          <path d="M 136 100 C 176 78, 180 122, 136 100" strokeWidth="0.8" opacity="0.8" />
          <line x1="136" y1="100" x2="185" y2="100" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.85" />

          {/* Top and Bottom Decorative Points */}
          <path d="M 100 28 C 108 48, 108 62, 100 74 C 92 62, 92 48, 100 28 Z" fill="rgba(255, 210, 63, 0.15)" stroke="url(#ajnaFiligree)" strokeWidth="1" />
          <path d="M 100 172 C 108 152, 108 138, 100 126 C 92 138, 92 152, 100 172 Z" fill="rgba(255, 210, 63, 0.15)" stroke="url(#ajnaFiligree)" strokeWidth="1" />
        </g>

        {/* Concentric Astronomical Rings & Dials */}
        <circle cx="100" cy="100" r="74" stroke="url(#ajnaMetallic)" strokeWidth="0.9" strokeDasharray="2 4" opacity="0.7" />
        <circle cx="100" cy="100" r="66" stroke="url(#ajnaFiligree)" strokeWidth="1.6" opacity="0.9" />
        <circle cx="100" cy="100" r="54" stroke="url(#ajnaMetallic)" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="46" fill="rgba(8, 5, 24, 0.85)" stroke="url(#ajnaFiligree)" strokeWidth="1.4" />

        {/* The Cosmic Eye Contour */}
        <path
          d="M 66 100 Q 100 72 134 100 Q 100 128 66 100 Z"
          stroke="url(#ajnaMetallic)"
          strokeWidth="1.8"
          fill="rgba(123, 108, 255, 0.3)"
        />

        {/* Inner Sacred Inverted Triangle */}
        <polygon
          points="100,116 80,84 120,84"
          stroke="url(#ajnaMetallic)"
          strokeWidth="1.4"
          fill="rgba(255, 210, 63, 0.2)"
        />

        {/* Golden Iris Bindu */}
        <circle cx="100" cy="100" r="6.5" fill="#FFFFFF" filter="drop-shadow(0 0 6px #7B6CFF)" />
        <circle cx="100" cy="100" r="3" fill="#FFD23F" />
      </svg>
    </motion.div>
  );
}
