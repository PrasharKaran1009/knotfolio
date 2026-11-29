'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter } from 'next/navigation';
import { CHAKRAS, ChakraConfig } from '@/types/chakra';

import SacredCenterKnot from './SacredCenterKnot';
import MuladharaRoot from './MuladharaRoot';
import SvadhisthanaSacral from './SvadhisthanaSacral';
import ManipuraSolar from './ManipuraSolar';
import AnahataHeart from './AnahataHeart';
import VishuddhaThroat from './VishuddhaThroat';
import AjnaThirdEye from './AjnaThirdEye';
import SahasraraCrown from './SahasraraCrown';

interface ChakraWheelItem {
  config: ChakraConfig;
  component: React.ComponentType<{
    size?: number;
    isHovered?: boolean;
    isTransitioning?: boolean;
  }>;
  angleDeg: number;
}

export default function SacredChakraWheel() {
  const router = useRouter();
  const [hoveredChakraId, setHoveredChakraId] = useState<string | null>(null);
  const [transitioningChakra, setTransitioningChakra] = useState<ChakraConfig | null>(null);
  const [transitionStage, setTransitionStage] = useState<'idle' | 'spinning' | 'expanding'>('idle');

  // Exact positions matching the reference image media_1795979317588_d4ba96d8.png:
  // Wheel radius: ~210px
  const wheelRadius = 210;

  const wheelItems: ChakraWheelItem[] = [
    {
      config: CHAKRAS.find((c) => c.id === 'crown')!,
      component: SahasraraCrown,
      angleDeg: -90, // Top (12 o'clock)
    },
    {
      config: CHAKRAS.find((c) => c.id === 'throat')!,
      component: VishuddhaThroat,
      angleDeg: -38.6, // Top-Right
    },
    {
      config: CHAKRAS.find((c) => c.id === 'heart')!,
      component: AnahataHeart,
      angleDeg: 12.8, // Right
    },
    {
      config: CHAKRAS.find((c) => c.id === 'root')!,
      component: MuladharaRoot,
      angleDeg: 64.2, // Bottom-Right
    },
    {
      config: CHAKRAS.find((c) => c.id === 'sacral')!,
      component: SvadhisthanaSacral,
      angleDeg: 115.6, // Bottom-Left
    },
    {
      config: CHAKRAS.find((c) => c.id === 'solar')!,
      component: ManipuraSolar,
      angleDeg: 167, // Left
    },
    {
      config: CHAKRAS.find((c) => c.id === 'thirdeye')!,
      component: AjnaThirdEye,
      angleDeg: 218.4, // Top-Left
    },
  ];

  const handleChakraClick = (chakra: ChakraConfig) => {
    if (transitionStage !== 'idle') return;

    setTransitioningChakra(chakra);
    setTransitionStage('spinning');

    // Spin for 600ms, then expand lines and rings
    setTimeout(() => {
      setTransitionStage('expanding');
      setTimeout(() => {
        router.push(chakra.route);
      }, 600);
    }, 650);
  };

  return (
    <div className="relative flex items-center justify-center w-[540px] h-[540px] sm:w-[620px] sm:h-[620px] select-none">
      {/* Background Astronomical Connecting Lines & Radial Rays (Rotates slowly) */}
      <motion.svg
        viewBox="0 0 600 600"
        className="absolute inset-0 w-full h-full pointer-events-none"
        animate={{
          rotate: transitionStage === 'idle' ? [0, 360] : 0,
        }}
        transition={{
          duration: 180, // Very slow, majestic cosmic rotation
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <defs>
          <linearGradient id="rayGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD23F" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#FFA62B" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FF3B4E" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Concentric Orbital Wheel Rings */}
        <circle cx="300" cy="300" r={wheelRadius} fill="none" stroke="rgba(255, 210, 63, 0.35)" strokeWidth="1.2" strokeDasharray="3 5" />
        <circle cx="300" cy="300" r={wheelRadius - 32} fill="none" stroke="rgba(255, 210, 63, 0.2)" strokeWidth="0.8" />
        <circle cx="300" cy="300" r={wheelRadius + 32} fill="none" stroke="rgba(199, 125, 255, 0.18)" strokeWidth="0.8" strokeDasharray="6 6" />

        {/* Radial Rays from Knot to each Chakra */}
        {wheelItems.map((item) => {
          const rad = (item.angleDeg * Math.PI) / 180;
          const x2 = 300 + Math.cos(rad) * wheelRadius;
          const y2 = 300 + Math.sin(rad) * wheelRadius;
          return (
            <g key={item.config.id}>
              {/* Golden Ray Line */}
              <line
                x1="300"
                y1="300"
                x2={x2}
                y2={y2}
                stroke="url(#rayGold)"
                strokeWidth="1.5"
                strokeDasharray="2 3"
                opacity="0.75"
              />
              {/* Outer Ray Extension Beyond Chakra */}
              <line
                x1={x2}
                y1={y2}
                x2={300 + Math.cos(rad) * (wheelRadius + 42)}
                y2={300 + Math.sin(rad) * (wheelRadius + 42)}
                stroke="rgba(255, 210, 63, 0.4)"
                strokeWidth="1"
              />
            </g>
          );
        })}
      </motion.svg>

      {/* The Central Golden 4-Lobed Sacred Knot */}
      <SacredCenterKnot />

      {/* The 7 Sacred Geometry Chakra Mandalas */}
      {wheelItems.map((item) => {
        const rad = (item.angleDeg * Math.PI) / 180;
        const x = Math.cos(rad) * wheelRadius;
        const y = Math.sin(rad) * wheelRadius;

        const isHovered = hoveredChakraId === item.config.id;
        const isTransitioning = transitioningChakra?.id === item.config.id;
        const isOtherDimmed = transitioningChakra !== null && !isTransitioning;

        const MandalaComponent = item.component;

        return (
          <motion.div
            key={item.config.id}
            className="absolute z-20 cursor-pointer"
            style={{
              transform: `translate(${x}px, ${y}px)`,
            }}
            animate={
              isTransitioning && transitionStage === 'spinning'
                ? { rotate: 1080 }
                : { rotate: 0 }
            }
            transition={
              isTransitioning && transitionStage === 'spinning'
                ? { duration: 0.65, ease: 'easeIn' }
                : { duration: 0.3 }
            }
            onMouseEnter={() => setHoveredChakraId(item.config.id)}
            onMouseLeave={() => setHoveredChakraId(null)}
            onClick={() => handleChakraClick(item.config)}
          >
            <MandalaComponent
              size={110}
              isHovered={isHovered}
              isTransitioning={isTransitioning}
            />

            {/* Mandala Name & Sanskrit Meaning Tooltip */}
            <AnimatePresence>
              {isHovered && !isTransitioning && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap z-40 pointer-events-none"
                >
                  <div
                    className="px-3.5 py-2 rounded-xl border backdrop-blur-xl shadow-2xl text-center"
                    style={{
                      backgroundColor: 'rgba(7, 6, 15, 0.92)',
                      borderColor: item.config.color,
                      boxShadow: `0 0 24px ${item.config.glowColor}`,
                    }}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <span
                        className="text-xs font-mono font-bold tracking-wider"
                        style={{ color: item.config.color }}
                      >
                        {item.config.sanskrit}
                      </span>
                      <span className="text-[10px] text-cosmic-muted font-mono">
                        · {item.config.name}
                      </span>
                    </div>
                    <div className="text-xs text-cosmic-text font-medium mt-0.5">
                      {item.config.sectionTitle}
                    </div>
                    <div className="text-[10px] text-cosmic-muted/80 font-mono mt-0.5">
                      Click to expand mandala rings into section
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}

      {/* Expanding Sacred Rings & Lines Animation on Chakra Click */}
      <AnimatePresence>
        {transitionStage === 'expanding' && transitioningChakra && (
          <motion.div
            initial={{ scale: 0.2, opacity: 0.8 }}
            animate={{ scale: 25, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed rounded-full pointer-events-none z-50 flex items-center justify-center"
            style={{
              width: '120px',
              height: '120px',
              border: `4px solid ${transitioningChakra.color}`,
              boxShadow: `0 0 140px 80px ${transitioningChakra.glowColor}, inset 0 0 60px ${transitioningChakra.color}`,
              background: `radial-gradient(circle, ${transitioningChakra.color} 30%, ${transitioningChakra.glowColor} 70%, transparent 100%)`,
            }}
          >
            {/* Concentric Expanding Filament Rings */}
            <div
              className="w-full h-full rounded-full border-2 border-white/80 animate-ping"
              style={{ animationDuration: '0.4s' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
