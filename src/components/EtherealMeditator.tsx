'use client';

import React from 'react';
import { motion } from 'motion/react';

export default function EtherealMeditator() {
  return (
    <div className="relative flex items-center justify-center w-full max-w-[700px] h-[580px] sm:h-[650px] select-none pointer-events-none">
      {/* 1. Global Sacred Geometry Line Matrix & Halos (matching the reference background) */}
      <svg
        viewBox="0 0 900 800"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45 overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id="sacredLineGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C77DFF" stopOpacity="0" />
            <stop offset="25%" stopColor="#FFD23F" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.8" />
            <stop offset="75%" stopColor="#37B7FF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#C77DFF" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="heartBurst" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="30%" stopColor="#FFD23F" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#07060F" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Major Horizontal Axis Line passing through heart/torso */}
        <line x1="0" y1="410" x2="900" y2="410" stroke="url(#sacredLineGold)" strokeWidth="1" />
        <line x1="120" y1="410" x2="780" y2="410" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="3 6" opacity="0.6" />

        {/* Axis Crosshair Ticks */}
        {[-300, -200, -100, 100, 200, 300].map((offset) => (
          <line
            key={offset}
            x1={450 + offset}
            y1="404"
            x2={450 + offset}
            y2="416"
            stroke="#FFD23F"
            strokeWidth="1"
            opacity="0.7"
          />
        ))}

        {/* Large Sacred Concentric Halos & Rings around Figure */}
        {/* Halo centered at Heart (y=380) */}
        <circle cx="450" cy="380" r="140" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="0.8" strokeDasharray="4 6" />
        <circle cx="450" cy="380" r="210" stroke="rgba(255, 210, 63, 0.28)" strokeWidth="1" />
        <circle cx="450" cy="380" r="280" stroke="rgba(199, 125, 255, 0.2)" strokeWidth="0.75" strokeDasharray="6 8" />
        <circle cx="450" cy="380" r="350" stroke="rgba(55, 183, 255, 0.15)" strokeWidth="0.6" />

        {/* Large Elliptical Aura enveloping the Meditator */}
        <ellipse cx="450" cy="380" rx="310" ry="240" stroke="rgba(255, 255, 255, 0.18)" strokeWidth="0.75" />
        <ellipse cx="450" cy="380" rx="370" ry="180" stroke="rgba(255, 210, 63, 0.15)" strokeWidth="0.6" strokeDasharray="4 8" />

        {/* Intersecting Sacred Diagonal Ray Filaments */}
        <line x1="150" y1="120" x2="750" y2="640" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="0.6" />
        <line x1="750" y1="120" x2="150" y2="640" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="0.6" />
      </svg>

      {/* 2. Concentric Golden Floor Ripples at the Lotus Base (Water / Cosmic Floor) */}
      <svg
        viewBox="0 0 600 240"
        className="absolute bottom-[-10px] w-full max-w-[620px] pointer-events-none opacity-85 overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id="floorRipple" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF3B4E" stopOpacity="0" />
            <stop offset="30%" stopColor="#FF8A3D" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#FFD23F" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#FF8A3D" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FF3B4E" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Perspective Elliptical Floor Rings */}
        <ellipse cx="300" cy="150" rx="270" ry="50" stroke="url(#floorRipple)" strokeWidth="1" strokeDasharray="3 6" opacity="0.4" />
        <ellipse cx="300" cy="150" rx="220" ry="40" stroke="url(#floorRipple)" strokeWidth="1.2" opacity="0.65" />
        <ellipse cx="300" cy="150" rx="170" ry="30" stroke="url(#floorRipple)" strokeWidth="1.5" opacity="0.85" />
        <ellipse cx="300" cy="150" rx="120" ry="20" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.9" />
        <ellipse cx="300" cy="150" rx="70" ry="12" stroke="#FFF2A3" strokeWidth="2" />

        {/* Central Root Base Focal Starburst */}
        <circle cx="300" cy="150" r="16" fill="#FFFFFF" filter="drop-shadow(0 0 12px #FFD23F)" />
        <circle cx="300" cy="150" r="32" fill="rgba(255, 210, 63, 0.35)" filter="blur(6px)" />
      </svg>

      {/* 3. The Luminous Mist Meditating Figure (Lotus Posture Padmasana) */}
      <motion.div
        animate={{
          scale: [1, 1.018, 1],
          opacity: [0.88, 0.98, 0.88],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative z-10 w-[380px] sm:w-[440px] h-[480px] sm:h-[540px] flex items-center justify-center"
      >
        {/* Soft Volumetric Core Mist Light */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 55%, rgba(220, 215, 255, 0.22) 0%, rgba(199, 125, 255, 0.12) 40%, transparent 70%)',
            filter: 'blur(28px)',
          }}
        />

        {/* Ethereal Vector Figure */}
        <svg
          viewBox="0 0 400 480"
          className="relative w-full h-full pointer-events-none overflow-visible"
          fill="none"
        >
          <defs>
            {/* Luminous Translucent Mist Gradient */}
            <linearGradient id="mistBody" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
              <stop offset="35%" stopColor="#E8E4FF" stopOpacity="0.25" />
              <stop offset="70%" stopColor="#C77DFF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FFD23F" stopOpacity="0.1" />
            </linearGradient>

            {/* Glowing Edge Border Filter */}
            <filter id="mistEdgeGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Translucent Mist Silhouette Body (Padmasana Form) */}
          <g filter="url(#mistEdgeGlow)">
            {/* Head (Crown & Forehead) */}
            <ellipse cx="200" cy="118" rx="26" ry="32" fill="url(#mistBody)" stroke="rgba(255, 255, 255, 0.85)" strokeWidth="1.2" />

            {/* Neck & Shoulders & Torso */}
            <path
              d="M 188 148 
                 C 184 158 160 166 140 174 
                 C 115 184 94 200 90 224 
                 C 86 250 96 295 106 330 
                 C 114 354 130 366 155 368 
                 C 178 370 190 358 200 358 
                 C 210 358 222 370 245 368 
                 C 270 366 286 354 294 330 
                 C 304 295 314 250 310 224 
                 C 306 200 285 184 260 174 
                 C 240 166 216 158 212 148 Z"
              fill="url(#mistBody)"
              stroke="rgba(255, 255, 255, 0.75)"
              strokeWidth="1.1"
            />

            {/* Crossed Arms & Hands Resting on Knees (Gyan Mudra) */}
            <path
              d="M 96 240 
                 C 75 285 45 348 38 382 
                 C 34 416 62 438 105 438 
                 C 140 438 178 418 200 412 
                 C 222 418 260 438 295 438 
                 C 338 416 366 416 362 382 
                 C 355 348 325 285 304 240 
                 C 294 285 278 335 264 365 
                 C 244 378 222 380 200 380 
                 C 178 380 156 378 136 365 
                 C 122 335 106 285 96 240 Z"
              fill="url(#mistBody)"
              stroke="rgba(255, 255, 255, 0.7)"
              strokeWidth="1"
            />

            {/* Crossed Legs (Lotus Foundation) */}
            <path
              d="M 46 410 
                 C 36 430 58 454 98 460 
                 C 142 466 178 448 200 448 
                 C 222 448 258 466 302 460 
                 C 342 454 364 430 354 410 
                 C 338 448 288 472 200 472 
                 C 112 472 62 448 46 410 Z"
              fill="url(#mistBody)"
              stroke="rgba(255, 255, 255, 0.75)"
              strokeWidth="1.1"
            />
          </g>

          {/* 4. Sushumna Central Spinal Energy Channel (Pure White/Gold Conduit) */}
          <line
            x1="200"
            y1="90"
            x2="200"
            y2="465"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            filter="drop-shadow(0 0 6px #FFD23F)"
          />
          <line
            x1="200"
            y1="100"
            x2="200"
            y2="460"
            stroke="#FFF4B8"
            strokeWidth="0.8"
            strokeDasharray="2 3"
          />

          {/* Ida & Pingala Weaving Sine Wave Nadis (Subtle Energy Filaments) */}
          <path
            d="M 200 120 
               Q 185 160 200 200 
               Q 215 240 200 280 
               Q 185 320 200 360 
               Q 215 400 200 440"
            stroke="rgba(199, 125, 255, 0.45)"
            strokeWidth="0.9"
            strokeDasharray="3 3"
          />
          <path
            d="M 200 120 
               Q 215 160 200 200 
               Q 185 240 200 280 
               Q 215 320 200 360 
               Q 185 400 200 440"
            stroke="rgba(55, 183, 255, 0.45)"
            strokeWidth="0.9"
            strokeDasharray="3 3"
          />

          {/* Heart Center Luminous Starburst */}
          <circle cx="200" cy="280" r="14" fill="url(#heartBurst)" />
          <circle cx="200" cy="280" r="3" fill="#FFFFFF" />

          {/* Constellation Light Nodes along Body Meridians */}
          {[
            [200, 120], // Ajna
            [200, 200], // Throat
            [200, 280], // Heart
            [200, 340], // Solar
            [200, 395], // Sacral
            [200, 460], // Root
            [140, 185], // Left Shoulder
            [260, 185], // Right Shoulder
            [90, 230],  // Left Elbow
            [310, 230], // Right Elbow
            [55, 415],  // Left Knee
            [345, 415], // Right Knee
          ].map(([nx, ny], idx) => (
            <circle
              key={idx}
              cx={nx}
              cy={ny}
              r="2.2"
              fill="#FFFFFF"
              filter="drop-shadow(0 0 4px #FFD23F)"
            />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
