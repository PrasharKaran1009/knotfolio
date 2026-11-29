'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ChakraMandalaProps {
  size?: number;
  isHovered?: boolean;
  isTransitioning?: boolean;
}

export default function AjnaThirdEye({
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
      {/* Outer Indigo-Gold Mystical Aura */}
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
            'radial-gradient(circle, rgba(123, 108, 255, 0.45) 0%, rgba(255, 210, 63, 0.25) 45%, transparent 72%)',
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
          <linearGradient id="ajnaGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F0EDFF" />
            <stop offset="35%" stopColor="#7B6CFF" />
            <stop offset="70%" stopColor="#FFD23F" />
            <stop offset="100%" stopColor="#4D36E2" />
          </linearGradient>

          <radialGradient id="ajnaInnerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7B6CFF" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#C77DFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#07060F" stopOpacity="0" />
          </radialGradient>

          <filter id="ajnaFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* The 2 Celestial Winged Petals of Ajna (Left and Right Wings) */}
        <g stroke="url(#ajnaGold)" strokeWidth="1.3" filter="url(#ajnaFilter)">
          {/* Left Wing Petal */}
          <path
            d="M 65 100 C 15 65, 10 135, 65 100 Z"
            fill="rgba(123, 108, 255, 0.18)"
          />
          <path d="M 65 100 C 25 78, 22 122, 65 100" strokeWidth="0.8" opacity="0.7" />
          <line x1="18" y1="100" x2="65" y2="100" strokeWidth="0.8" strokeDasharray="2 3" opacity="0.6" />

          {/* Right Wing Petal */}
          <path
            d="M 135 100 C 185 65, 190 135, 135 100 Z"
            fill="rgba(123, 108, 255, 0.18)"
          />
          <path d="M 135 100 C 175 78, 178 122, 135 100" strokeWidth="0.8" opacity="0.7" />
          <line x1="135" y1="100" x2="182" y2="100" strokeWidth="0.8" strokeDasharray="2 3" opacity="0.6" />

          {/* Top and Bottom Decorative Points */}
          <path d="M 100 35 C 108 50, 108 60, 100 68 C 92 60, 92 50, 100 35 Z" fill="rgba(255, 210, 63, 0.12)" />
          <path d="M 100 165 C 108 150, 108 140, 100 132 C 92 140, 92 150, 100 165 Z" fill="rgba(255, 210, 63, 0.12)" />
        </g>

        {/* Concentric Eye Dials */}
        <circle cx="100" cy="100" r="62" stroke="url(#ajnaGold)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="54" stroke="url(#ajnaGold)" strokeWidth="1.5" opacity="0.85" />
        <circle cx="100" cy="100" r="42" fill="url(#ajnaInnerGlow)" stroke="url(#ajnaGold)" strokeWidth="1.2" />

        {/* The Cosmic Eye Contour */}
        <path
          d="M 64 100 Q 100 70 136 100 Q 100 130 64 100 Z"
          stroke="url(#ajnaGold)"
          strokeWidth="1.6"
          fill="rgba(123, 108, 255, 0.25)"
        />

        {/* Inverted Triangle inside Eye */}
        <polygon
          points="100,114 82,86 118,86"
          stroke="url(#ajnaGold)"
          strokeWidth="1.4"
          fill="rgba(255, 210, 63, 0.2)"
        />

        {/* Center Golden Iris / Bindu */}
        <circle cx="100" cy="100" r="6" fill="#F0EDFF" />
        <circle cx="100" cy="100" r="2.5" fill="#FFFFFF" />
      </svg>
    </motion.div>
  );
}
