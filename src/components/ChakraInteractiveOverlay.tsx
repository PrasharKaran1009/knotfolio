'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';

export interface ChakraNode {
  id: string;
  name: string;
  sanskrit: string;
  domain: string;
  route: string;
  asset: string;
  xPercent: number; // Percentage on 3671x1541 stage
  yPercent: number; // Percentage on 3671x1541 stage
  color: string;
  glowColor: string;
  idleDuration: number;
  idleDirection: 1 | -1;
}

export const CHAKRA_NODES: ChakraNode[] = [
  {
    id: 'crown',
    name: 'Crown',
    sanskrit: 'Sahasrara',
    domain: 'Contact & Synthesis',
    route: '/section/crown',
    asset: '/assests/hero/chakras/Neon%20Violet%20Om%20Crown%20Chakra%20Mandala.png',
    xPercent: 49.99, // 1835px / 3671px
    yPercent: 15.18, // 234px / 1541px
    color: '#C77DFF',
    glowColor: 'rgba(199, 125, 255, 0.9)',
    idleDuration: 45,
    idleDirection: 1,
  },
  {
    id: 'thirdeye',
    name: 'Third Eye',
    sanskrit: 'Ajna',
    domain: 'Resume & Credentials',
    route: '/section/thirdeye',
    asset: '/assests/hero/chakras/Glowing%20Indigo%20Third%20Eye%20Mandala.png',
    xPercent: 39.25, // 1441px / 3671px
    yPercent: 27.51, // 424px / 1541px
    color: '#7B6CFF',
    glowColor: 'rgba(123, 108, 255, 0.9)',
    idleDuration: 52,
    idleDirection: -1,
  },
  {
    id: 'throat',
    name: 'Throat',
    sanskrit: 'Vishuddha',
    domain: 'Achievements & Honors',
    route: '/section/throat',
    asset: '/assests/hero/chakras/Glowing%20Cyan%20Throat%20Chakra%20Mandala.png',
    xPercent: 60.56, // 2223px / 3671px
    yPercent: 27.51, // 424px / 1541px
    color: '#37B7FF',
    glowColor: 'rgba(55, 183, 255, 0.9)',
    idleDuration: 48,
    idleDirection: 1,
  },
  {
    id: 'solar',
    name: 'Solar Plexus',
    sanskrit: 'Manipura',
    domain: 'The Project Pillars',
    route: '/section/solar',
    asset: '/assests/hero/chakras/Glowing%20Golden%20Solar%20Plexus%20Chakra%20Mandala.png',
    xPercent: 36.15, // 1327px / 3671px
    yPercent: 47.31, // 729px / 1541px
    color: '#FFD23F',
    glowColor: 'rgba(255, 210, 63, 0.9)',
    idleDuration: 54,
    idleDirection: 1,
  },
  {
    id: 'heart',
    name: 'Heart',
    sanskrit: 'Anahata',
    domain: 'Experience & Journey',
    route: '/section/heart',
    asset: '/assests/hero/chakras/Neon%20Emerald%20Heart%20Chakra%20Mandala.png',
    xPercent: 65.13, // 2391px / 3671px
    yPercent: 47.31, // 729px / 1541px
    color: '#2EE59D',
    glowColor: 'rgba(46, 229, 157, 0.9)',
    idleDuration: 42,
    idleDirection: -1,
  },
  {
    id: 'sacral',
    name: 'Sacral',
    sanskrit: 'Svadhishthana',
    domain: 'Skills Constellation',
    route: '/section/sacral',
    asset: '/assests/hero/chakras/Glowing%20Sacral%20Chakra%20Mandala.png',
    xPercent: 41.60, // 1527px / 3671px
    yPercent: 66.45, // 1024px / 1541px
    color: '#FF8A3D',
    glowColor: 'rgba(255, 138, 61, 0.9)',
    idleDuration: 50,
    idleDirection: -1,
  },
  {
    id: 'root',
    name: 'Root',
    sanskrit: 'Muladhara',
    domain: 'Identity & Philosophy',
    route: '/section/root',
    asset: '/assests/hero/chakras/Glowing%20Red%20Root%20Chakra%20Mandala.png',
    xPercent: 58.35, // 2142px / 3671px
    yPercent: 66.45, // 1024px / 1541px
    color: '#FF3B4E',
    glowColor: 'rgba(255, 59, 78, 0.9)',
    idleDuration: 46,
    idleDirection: 1,
  },
];

interface Props {
  onSelectChakra?: (chakra: ChakraNode) => void;
  selectedChakraId?: string | null;
}

export default function ChakraInteractiveOverlay({ onSelectChakra, selectedChakraId }: Props) {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeChakra, setActiveChakra] = useState<ChakraNode | null>(null);

  const handleClick = (chakra: ChakraNode) => {
    if (activeChakra) return; // Prevent multiple clicks during transition
    setActiveChakra(chakra);
    if (onSelectChakra) onSelectChakra(chakra);

    // Cinematic zoom forward & spin transition into orbit section
    setTimeout(() => {
      router.push(chakra.route);
    }, 1000);
  };

  const isTransitioning = activeChakra !== null || selectedChakraId !== null;

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-20">
      {/* 7 Sacred Chakra Mandala Nodes */}
      {CHAKRA_NODES.map((chakra) => {
        const isHovered = hoveredId === chakra.id;
        const isSelected = activeChakra?.id === chakra.id || selectedChakraId === chakra.id;
        const isFaded = isTransitioning && !isSelected;

        return (
          <div
            key={chakra.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer pointer-events-auto"
            style={{
              left: `${chakra.xPercent}%`,
              top: `${chakra.yPercent}%`,
              width: '7.73%', // 284px on 3671px stage
              aspectRatio: '1 / 1',
              zIndex: isSelected ? 60 : isHovered ? 40 : 25,
            }}
            onMouseEnter={() => !isTransitioning && setHoveredId(chakra.id)}
            onMouseLeave={() => !isTransitioning && setHoveredId(null)}
            onClick={() => handleClick(chakra)}
            role="button"
            tabIndex={0}
            aria-label={`${chakra.name} Chakra (${chakra.sanskrit}) - ${chakra.domain}`}
          >
            {/* 1. Concentric Expanding Resonance Waves (on Click / Hover) */}
            <AnimatePresence>
              {(isSelected || isHovered) && (
                <>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0.8 }}
                    animate={
                      isSelected
                        ? { scale: [1, 2.5, 7], opacity: [0.9, 0.6, 0] }
                        : { scale: [1, 1.35, 1], opacity: [0.4, 0.8, 0.4] }
                    }
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                      duration: isSelected ? 0.9 : 2.4,
                      repeat: isSelected ? 0 : Infinity,
                      ease: 'easeOut',
                    }}
                    className="absolute inset-0 rounded-full border border-dashed pointer-events-none"
                    style={{
                      borderColor: chakra.color,
                      boxShadow: `0 0 24px ${chakra.glowColor}`,
                    }}
                  />
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0.5 }}
                    animate={
                      isSelected
                        ? { scale: [1, 3.8, 11], opacity: [0.7, 0.4, 0] }
                        : { scale: [1.1, 1.5, 1.1], opacity: [0.2, 0.5, 0.2] }
                    }
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{
                      duration: isSelected ? 1.05 : 3.2,
                      repeat: isSelected ? 0 : Infinity,
                      ease: 'easeOut',
                      delay: isSelected ? 0.1 : 0.4,
                    }}
                    className="absolute inset-0 rounded-full border pointer-events-none"
                    style={{
                      borderColor: chakra.color,
                      boxShadow: `0 0 35px ${chakra.glowColor}`,
                    }}
                  />
                </>
              )}
            </AnimatePresence>

            {/* 2. Ambient Color Aura Glow */}
            <motion.div
              animate={{
                scale: isSelected ? [1, 1.6, 8] : isHovered ? 1.25 : [1, 1.08, 1],
                opacity: isSelected ? [0.6, 1, 0] : isHovered ? 0.95 : isFaded ? 0.1 : 0.5,
              }}
              transition={{
                duration: isSelected ? 1.0 : isHovered ? 0.3 : 4,
                repeat: isSelected || isHovered ? 0 : Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0 rounded-full blur-xl pointer-events-none"
              style={{
                backgroundColor: chakra.color,
              }}
            />

            {/* 3. The Real Extracted Transparent Mandala Wheel */}
            <motion.div
              animate={
                isSelected
                  ? {
                      scale: [1, 1.35, 18], // Zooms directly toward the user!
                      rotate: [0, 360 * chakra.idleDirection, 1080 * chakra.idleDirection],
                      opacity: [1, 1, 0.9, 0],
                    }
                  : {
                      scale: isHovered ? 1.12 : isFaded ? 0.6 : 1,
                      opacity: isFaded ? 0.2 : 1,
                    }
              }
              transition={
                isSelected
                  ? {
                      duration: 1.0,
                      ease: [0.16, 1, 0.3, 1], // Smooth exponential zoom
                    }
                  : {
                      duration: 0.4,
                      ease: 'easeOut',
                    }
              }
              className="relative w-full h-full flex items-center justify-center pointer-events-none"
            >
              {/* Continuous Idle Spin Layer */}
              <motion.div
                animate={
                  isSelected
                    ? undefined
                    : {
                        rotate: [0, 360 * chakra.idleDirection],
                      }
                }
                transition={
                  isSelected
                    ? undefined
                    : {
                        duration: chakra.idleDuration,
                        repeat: Infinity,
                        ease: 'linear',
                      }
                }
                className="w-full h-full flex items-center justify-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={chakra.asset}
                  alt={`${chakra.name} Mandala`}
                  className="w-full h-full object-contain filter select-none transition-all duration-300"
                  style={{
                    filter: isHovered
                      ? `drop-shadow(0 0 16px ${chakra.glowColor}) drop-shadow(0 0 32px ${chakra.glowColor})`
                      : `drop-shadow(0 0 10px ${chakra.glowColor})`,
                  }}
                  draggable={false}
                />
              </motion.div>
            </motion.div>

            {/* 4. Sacred Tooltip (On Hover) */}
            <AnimatePresence>
              {isHovered && !isTransitioning && (
                <motion.div
                  initial={{ opacity: 0, y: chakra.yPercent > 50 ? -12 : 12, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: chakra.yPercent > 50 ? -8 : 8, scale: 0.95 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="absolute pointer-events-none flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border border-white/20 bg-[#07050ec4] backdrop-blur-xl shadow-2xl shadow-black/80 whitespace-nowrap z-50"
                  style={{
                    [chakra.yPercent > 50 ? 'bottom' : 'top']: '112%',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full animate-ping"
                      style={{ backgroundColor: chakra.color }}
                    />
                    <span
                      className="text-xs uppercase tracking-widest font-mono font-medium"
                      style={{ color: chakra.color }}
                    >
                      {chakra.sanskrit}
                    </span>
                    <span className="text-white/40 text-xs">·</span>
                    <span className="text-white text-xs font-serif font-light tracking-wide">
                      {chakra.name}
                    </span>
                  </div>
                  <div className="text-[10px] text-white/70 font-sans tracking-wider mt-0.5">
                    {chakra.domain}
                  </div>
                  <div className="text-[9px] text-white/40 font-mono tracking-widest mt-1.5 flex items-center gap-1">
                    <span>EXPLORE ORBIT</span>
                    <span>→</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      {/* 5. Fullscreen Cinematic Portal Wash (Flashes during selection) */}
      <AnimatePresence>
        {activeChakra && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0.95] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, ease: 'easeInOut' }}
            className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center"
            style={{
              background: `radial-gradient(circle at ${activeChakra.xPercent}% ${activeChakra.yPercent}%, ${activeChakra.color} 0%, #040308 75%)`,
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
