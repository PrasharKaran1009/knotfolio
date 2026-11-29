'use client';

import React from 'react';
import { motion } from 'motion/react';

export default function CosmicKnot() {
  return (
    <div className="relative flex items-center justify-center w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] pointer-events-none select-none z-10">
      {/* Ambient Pulsing Core Glow */}
      <motion.div
        animate={{
          scale: [0.95, 1.08, 0.95],
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(199, 125, 255, 0.5) 0%, rgba(255, 138, 61, 0.3) 40%, transparent 70%)',
        }}
      />

      {/* The 3D Metallic Cosmic Knot SVG */}
      <motion.svg
        viewBox="0 0 300 300"
        className="relative w-full h-full"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <defs>
          {/* Metallic Cosmic Knot Gradients */}
          <linearGradient id="knotGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C77DFF" />
            <stop offset="35%" stopColor="#7B6CFF" />
            <stop offset="70%" stopColor="#FF8A3D" />
            <stop offset="100%" stopColor="#FFD23F" />
          </linearGradient>

          <linearGradient id="knotGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#37B7FF" />
            <stop offset="50%" stopColor="#C77DFF" />
            <stop offset="100%" stopColor="#FF3B4E" />
          </linearGradient>

          <radialGradient id="centerCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#C77DFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#07060F" stopOpacity="0" />
          </radialGradient>

          {/* Deep Glow Filter */}
          <filter id="knotGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Central Core Light */}
        <circle cx="150" cy="150" r="45" fill="url(#centerCore)" />

        {/* Interlocking Torus Trefoil Strands */}
        {/* Strand 1: Top-Left to Center */}
        <path
          d="M 150 40 C 220 40, 260 120, 220 180 C 180 240, 90 240, 60 170 C 30 100, 100 40, 150 40 Z"
          fill="none"
          stroke="url(#knotGrad1)"
          strokeWidth="18"
          strokeLinecap="round"
          filter="url(#knotGlow)"
          opacity="0.95"
        />

        {/* Strand 2: Overlapping Symmetrical Loops */}
        <path
          d="M 80 210 C 30 150, 60 70, 140 70 C 220 70, 250 170, 180 220 C 120 260, 50 190, 80 210 Z"
          fill="none"
          stroke="url(#knotGrad2)"
          strokeWidth="14"
          strokeLinecap="round"
          opacity="0.9"
        />

        {/* Strand 3: Bright Specular Highlight Core */}
        <path
          d="M 150 45 C 215 45, 250 120, 215 175 C 180 230, 95 230, 65 170 C 35 110, 105 45, 150 45 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          opacity="0.8"
        />

        {/* Outer Orbit Concentric Trace */}
        <circle
          cx="150"
          cy="150"
          r="125"
          fill="none"
          stroke="rgba(255, 255, 255, 0.12)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
      </motion.svg>
    </div>
  );
}
