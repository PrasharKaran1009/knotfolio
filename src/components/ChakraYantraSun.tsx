'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChakraConfig } from '@/types/chakra';

interface ChakraYantraSunProps {
  chakra: ChakraConfig;
  isHovered: boolean;
  isTransitioning: boolean;
  isOtherDimmed: boolean;
  onHover: (hovered: boolean) => void;
  onClick: () => void;
}

export default function ChakraYantraSun({
  chakra,
  isHovered,
  isTransitioning,
  isOtherDimmed,
  onHover,
  onClick,
}: ChakraYantraSunProps) {
  return (
    <div
      className="relative flex items-center justify-center cursor-pointer select-none group"
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onClick={onClick}
    >
      {/* Outer Volumetric Cosmic Corona */}
      <motion.div
        animate={{
          scale: isTransitioning ? 1.5 : isHovered ? 1.3 : [1, 1.12, 1],
          opacity: isOtherDimmed ? 0.1 : isHovered || isTransitioning ? 1 : 0.7,
        }}
        transition={{
          duration: isHovered ? 0.3 : 3,
          repeat: isHovered || isTransitioning ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '74px',
          height: '74px',
          background: `radial-gradient(circle, ${chakra.glowColor} 0%, rgba(7,6,15,0) 70%)`,
          filter: 'blur(10px)',
        }}
      />

      {/* The Sun Sphere Orb */}
      <motion.div
        className="relative flex items-center justify-center w-12 h-12 rounded-full border border-white/40 shadow-2xl backdrop-blur-sm"
        style={{
          background: `radial-gradient(circle at 35% 35%, #ffffff 0%, ${chakra.color} 50%, rgba(7, 6, 15, 0.95) 100%)`,
          boxShadow: `0 0 25px ${chakra.color}, inset 0 0 12px rgba(255, 255, 255, 0.6)`,
        }}
        animate={
          isTransitioning
            ? { rotate: 1080, scale: 1.35 }
            : isHovered
            ? { scale: 1.15 }
            : { scale: 1 }
        }
        transition={
          isTransitioning
            ? { duration: 0.6, ease: 'easeIn' }
            : { duration: 0.25 }
        }
      >
        {/* Intricate Sacred Geometry Yantra Inside The Sun */}
        <svg
          viewBox="0 0 100 100"
          className="w-8 h-8 pointer-events-none"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
        >
          {/* Concentric Circle */}
          <circle cx="50" cy="50" r="40" strokeOpacity="0.8" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="32" strokeOpacity="0.6" strokeDasharray="3 3" />

          {/* Interlocking Yantra Hexagram / Star */}
          <polygon
            points="50,16 79,66 21,66"
            stroke={chakra.color}
            strokeWidth="2"
            fill="rgba(255,255,255,0.15)"
          />
          <polygon
            points="50,84 21,34 79,34"
            stroke="#FFFFFF"
            strokeWidth="2"
            fill="rgba(255,255,255,0.1)"
          />

          {/* Inner Golden Seed Point / Bindu */}
          <circle cx="50" cy="50" r="4.5" fill="#FFFFFF" />
        </svg>
      </motion.div>

      {/* Preview Tooltip Card on Hover */}
      <AnimatePresence>
        {isHovered && !isTransitioning && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-3 whitespace-nowrap z-40 pointer-events-none"
          >
            <div
              className="px-3 py-2 rounded-xl border backdrop-blur-xl shadow-2xl"
              style={{
                backgroundColor: 'rgba(7, 6, 15, 0.92)',
                borderColor: chakra.color,
                boxShadow: `0 0 24px ${chakra.glowColor}`,
              }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-mono font-bold uppercase tracking-wider"
                  style={{ color: chakra.color }}
                >
                  {chakra.name}
                </span>
                <span className="text-[10px] text-cosmic-muted font-mono">
                  · {chakra.sanskrit}
                </span>
              </div>
              <div className="text-xs text-cosmic-text font-medium mt-0.5">
                {chakra.sectionTitle}
              </div>
              <div className="text-[10px] text-cosmic-muted/80 font-mono mt-0.5">
                Click to enter · spin → expand → iris
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
