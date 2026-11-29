'use client';

import React from 'react';

export default function CosmicLandscape() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Distant Planetary Ring Curve Arc */}
      <svg
        viewBox="0 0 1440 900"
        className="absolute inset-0 w-full h-full opacity-35"
        preserveAspectRatio="xMidYMid slice"
      >
        <ellipse
          cx="300"
          cy="750"
          rx="980"
          ry="580"
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="300"
          cy="750"
          rx="1080"
          ry="630"
          fill="none"
          stroke="url(#ringGrad2)"
          strokeWidth="0.8"
        />
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C77DFF" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#7B6CFF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#37B7FF" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="ringGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF3B4E" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#C77DFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#2EE59D" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Atmospheric Horizon Nebula Glow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[45vh]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(199, 125, 255, 0.28) 0%, rgba(123, 108, 255, 0.15) 35%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Foreground Rocky Planetary Ridge */}
      <svg
        viewBox="0 0 1440 380"
        className="absolute bottom-0 left-0 right-0 w-full h-[28vh] sm:h-[32vh] select-none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="terrainGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#151226" />
            <stop offset="35%" stopColor="#0B0916" />
            <stop offset="100%" stopColor="#040308" />
          </linearGradient>

          <linearGradient id="creviceGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF3B4E" stopOpacity="0" />
            <stop offset="45%" stopColor="#C77DFF" stopOpacity="0.8" />
            <stop offset="55%" stopColor="#7B6CFF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#37B7FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Rocky Crags & Mountains Path */}
        <path
          d="M 0 240 
             Q 180 190 340 210 
             T 720 180 
             T 1100 200 
             Q 1300 170 1440 220 
             L 1440 380 
             L 0 380 Z"
          fill="url(#terrainGrad)"
        />

        {/* Glowing Energy Crevices in the Rocks */}
        <path
          d="M 420 280 Q 560 250 720 260 T 960 285"
          fill="none"
          stroke="url(#creviceGlow)"
          strokeWidth="3"
          filter="drop-shadow(0 0 8px rgba(199, 125, 255, 0.9))"
        />
        <path
          d="M 640 310 Q 720 295 820 315"
          fill="none"
          stroke="url(#creviceGlow)"
          strokeWidth="2"
          filter="drop-shadow(0 0 6px rgba(123, 108, 255, 0.8))"
        />

        {/* The Standing Traveler Silhouette (Karan looking up at the Knot) */}
        {/* Centered at x=720, standing on the ridge peak at y=180 */}
        <g transform="translate(720, 182)">
          {/* Standing Figure */}
          {/* Head */}
          <circle cx="0" cy="-42" r="5" fill="#05040A" stroke="#C77DFF" strokeWidth="0.5" />
          {/* Torso & Backpack/Jacket */}
          <path
            d="M -5 -36 C -7 -25 -8 -15 -6 -5 L 6 -5 C 8 -15 7 -25 5 -36 Z"
            fill="#05040A"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.5"
          />
          {/* Legs */}
          <line x1="-3" y1="-5" x2="-4" y2="0" stroke="#05040A" strokeWidth="3" strokeLinecap="round" />
          <line x1="3" y1="-5" x2="4" y2="0" stroke="#05040A" strokeWidth="3" strokeLinecap="round" />
          {/* Figure Ground Shadow */}
          <ellipse cx="0" cy="1" rx="9" ry="2" fill="#000000" opacity="0.8" />
          {/* Ambient Rim Light on Silhouette */}
          <ellipse cx="0" cy="0" rx="14" ry="4" fill="rgba(199, 125, 255, 0.25)" filter="blur(2px)" />
        </g>
      </svg>
    </div>
  );
}
