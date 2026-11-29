'use client';

import React from 'react';

interface MeditatingSilhouetteProps {
  onHoverStateChange?: (isHovered: boolean) => void;
  isAligned?: boolean;
}

export default function MeditatingSilhouette({
  onHoverStateChange,
  isAligned = false,
}: MeditatingSilhouetteProps) {
  return (
    <div
      className="relative flex items-center justify-center w-full max-w-[560px] aspect-square select-none cursor-pointer"
      onMouseEnter={() => onHoverStateChange?.(true)}
      onMouseLeave={() => onHoverStateChange?.(false)}
    >
      {/* Sacred Geometry Background Rings */}
      <svg
        viewBox="0 0 600 600"
        className="absolute inset-0 w-full h-full pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: isAligned ? 'scale(1.05)' : 'scale(1)',
          opacity: isAligned ? 0.22 : 0.12,
        }}
        fill="none"
        stroke="currentColor"
      >
        <circle cx="300" cy="300" r="260" stroke="#F2EFFA" strokeWidth="0.8" strokeDasharray="4 8" />
        <circle cx="300" cy="300" r="210" stroke="#C77DFF" strokeWidth="1" opacity="0.6" />
        <circle cx="300" cy="300" r="160" stroke="#37B7FF" strokeWidth="0.75" strokeDasharray="6 6" />
        <circle cx="300" cy="300" r="90" stroke="#F2EFFA" strokeWidth="0.5" />
        
        {/* Subtle Diagonal & Axis Geometry lines */}
        <line x1="300" y1="30" x2="300" y2="570" stroke="#F2EFFA" strokeWidth="0.5" strokeDasharray="3 9" />
        <line x1="30" y1="300" x2="570" y2="300" stroke="#F2EFFA" strokeWidth="0.5" strokeDasharray="3 9" />
        
        {/* Sacred Hexagon / Triangle Traces */}
        <polygon points="300,90 481,405 119,405" stroke="#7B6CFF" strokeWidth="0.5" opacity="0.4" />
        <polygon points="300,510 119,195 481,195" stroke="#2EE59D" strokeWidth="0.5" opacity="0.4" />
      </svg>

      {/* Central Spinal Energy Conduit */}
      <div
        className="absolute top-[18%] bottom-[17%] w-[1.5px] pointer-events-none transition-opacity duration-500"
        style={{
          background: 'linear-gradient(to bottom, #C77DFF, #7B6CFF, #37B7FF, #2EE59D, #FFD23F, #FF8A3D, #FF3B4E)',
          opacity: isAligned ? 0.85 : 0.25,
          filter: isAligned ? 'drop-shadow(0 0 8px rgba(199, 125, 255, 0.8))' : 'none',
        }}
      />

      {/* Breathing Aura Behind Silhouette */}
      <div
        className="absolute w-[320px] h-[380px] rounded-full pointer-events-none transition-all duration-1000"
        style={{
          background: isAligned
            ? 'radial-gradient(circle, rgba(199, 125, 255, 0.2) 0%, rgba(55, 183, 255, 0.1) 40%, transparent 75%)'
            : 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%)',
          filter: 'blur(32px)',
        }}
      />

      {/* The Meditating Silhouette Vector */}
      <svg
        viewBox="0 0 400 480"
        className="relative z-10 w-[78%] h-[78%] pointer-events-none transition-transform duration-700 ease-out"
        style={{
          filter: isAligned
            ? 'drop-shadow(0 0 24px rgba(199, 125, 255, 0.35)) drop-shadow(0 0 6px rgba(255, 255, 255, 0.4))'
            : 'drop-shadow(0 0 16px rgba(255, 255, 255, 0.15))',
        }}
      >
        <defs>
          <linearGradient id="figureGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#F2EFFA" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#A39FB8" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        {/* Head */}
        <circle cx="200" cy="95" r="32" fill="url(#figureGradient)" />

        {/* Neck & Shoulders */}
        <path
          d="M 188 126 C 188 135 170 148 145 156 C 120 164 96 180 92 205 C 88 230 98 275 106 310 C 112 335 125 350 148 354 C 170 358 185 345 200 345 C 215 345 230 358 252 354 C 275 350 288 335 294 310 C 302 275 312 230 308 205 C 304 180 280 164 255 156 C 230 148 212 135 212 126 Z"
          fill="url(#figureGradient)"
        />

        {/* Arms folded in meditation / Gyan Mudra onto knees */}
        <path
          d="M 100 230 C 80 270 50 330 45 365 C 40 400 65 425 110 425 C 145 425 180 405 200 400 C 220 405 255 425 290 425 C 335 425 360 400 355 365 C 350 330 320 270 300 230 C 290 280 275 330 260 360 C 240 372 220 375 200 375 C 180 375 160 372 140 360 C 125 330 110 280 100 230 Z"
          fill="url(#figureGradient)"
          opacity="0.95"
        />

        {/* Crossed Legs (Lotus Base) */}
        <path
          d="M 50 395 C 40 415 60 440 100 448 C 145 455 180 435 200 435 C 220 435 255 455 300 448 C 340 440 360 415 350 395 C 335 435 285 460 200 460 C 115 460 65 435 50 395 Z"
          fill="url(#figureGradient)"
        />
      </svg>
    </div>
  );
}
