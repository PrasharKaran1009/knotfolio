'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter } from 'next/navigation';
import { CHAKRAS, ChakraConfig } from '@/types/chakra';

import EtherealMeditator from './EtherealMeditator';
import SahasraraCrown from './chakras/SahasraraCrown';
import AjnaThirdEye from './chakras/AjnaThirdEye';
import VishuddhaThroat from './chakras/VishuddhaThroat';
import ManipuraSolar from './chakras/ManipuraSolar';
import AnahataHeart from './chakras/AnahataHeart';
import SvadhisthanaSacral from './chakras/SvadhisthanaSacral';
import MuladharaRoot from './chakras/MuladharaRoot';

interface ChakraPosition {
  config: ChakraConfig;
  component: React.ComponentType<{
    size?: number;
    isHovered?: boolean;
    isTransitioning?: boolean;
  }>;
  x: number; // px from center
  y: number; // px from center
  sanskritName: string;
  domain: string;
}

export default function SacredHeroScene() {
  const router = useRouter();
  const [hoveredChakraId, setHoveredChakraId] = useState<string | null>(null);
  const [transitioningChakra, setTransitioningChakra] = useState<ChakraConfig | null>(null);
  const [transitionStage, setTransitionStage] = useState<'idle' | 'spinning' | 'expanding'>('idle');

  // Exact positions matching media_1795979317588_33861b47.jpg
  // Arched celestial crown surrounding the ethereal meditator:
  // Center is at (0, 0)
  const chakraPositions: ChakraPosition[] = [
    {
      config: CHAKRAS.find((c) => c.id === 'crown')!,
      component: SahasraraCrown,
      x: 0,
      y: -240, // Top Center above head
      sanskritName: 'Sahasrara',
      domain: 'Crown · Creation & Synthesis',
    },
    {
      config: CHAKRAS.find((c) => c.id === 'thirdeye')!,
      component: AjnaThirdEye,
      x: -165,
      y: -175, // Upper Left
      sanskritName: 'Ajna',
      domain: 'Third Eye · Perception & Resume',
    },
    {
      config: CHAKRAS.find((c) => c.id === 'throat')!,
      component: VishuddhaThroat,
      x: 165,
      y: -175, // Upper Right
      sanskritName: 'Vishuddha',
      domain: 'Throat · Expression & Honors',
    },
    {
      config: CHAKRAS.find((c) => c.id === 'solar')!,
      component: ManipuraSolar,
      x: -245,
      y: -40, // Middle Left (torso level)
      sanskritName: 'Manipura',
      domain: 'Solar Plexus · Will & Projects',
    },
    {
      config: CHAKRAS.find((c) => c.id === 'heart')!,
      component: AnahataHeart,
      x: 245,
      y: -40, // Middle Right (heart level)
      sanskritName: 'Anahata',
      domain: 'Heart · Connection & Experience',
    },
    {
      config: CHAKRAS.find((c) => c.id === 'sacral')!,
      component: SvadhisthanaSacral,
      x: -180,
      y: 110, // Lower Left (near knee)
      sanskritName: 'Svadhisthana',
      domain: 'Sacral · Creation & Skills',
    },
    {
      config: CHAKRAS.find((c) => c.id === 'root')!,
      component: MuladharaRoot,
      x: 180,
      y: 110, // Lower Right (near knee)
      sanskritName: 'Muladhara',
      domain: 'Root · Foundation & Identity',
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
    <div className="relative flex items-center justify-center w-full max-w-[960px] min-h-[640px] sm:min-h-[720px] select-none">
      {/* 1. Connecting Cosmic Golden Circuit Lines & Orbital Dials */}
      <svg
        viewBox="0 0 900 800"
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id="circuitGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C77DFF" stopOpacity="0.3" />
            <stop offset="30%" stopColor="#FFD23F" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#37B7FF" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#FF3B4E" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Outer Circular Aura connecting all 7 Chakra Centers */}
        {/* Crown: (450, 160), Throat: (615, 225), Heart: (695, 360), Root: (630, 510) */}
        {/* Ajna: (285, 225), Solar: (205, 360), Sacral: (270, 510) */}
        <ellipse
          cx="450"
          cy="370"
          rx="250"
          ry="210"
          stroke="url(#circuitGold)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          opacity="0.65"
        />
        <ellipse
          cx="450"
          cy="370"
          rx="275"
          ry="235"
          stroke="rgba(255, 210, 63, 0.25)"
          strokeWidth="0.8"
        />

        {/* Direct Radiant Rays connecting Figure Heart (450, 370) to each Chakra */}
        {chakraPositions.map((pos) => {
          const cx = 450 + pos.x;
          const cy = 400 + pos.y;
          return (
            <g key={pos.config.id}>
              <line
                x1="450"
                y1="380"
                x2={cx}
                y2={cy}
                stroke="url(#circuitGold)"
                strokeWidth="1"
                strokeDasharray="2 4"
                opacity="0.55"
              />
              <circle cx={cx} cy={cy} r="54" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="0.8" strokeDasharray="3 3" />
            </g>
          );
        })}
      </svg>

      {/* 2. The Ethereal Mist Meditating Figure (Centered) */}
      <EtherealMeditator />

      {/* 3. The 7 Metallic Sacred Chakra Mandalas in Arched Crown Formation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {chakraPositions.map((pos) => {
          const isHovered = hoveredChakraId === pos.config.id;
          const isTransitioning = transitioningChakra?.id === pos.config.id;
          const isOtherDimmed = transitioningChakra !== null && !isTransitioning;
          const MandalaComponent = pos.component;

          return (
            <motion.div
              key={pos.config.id}
              className="absolute pointer-events-auto cursor-pointer"
              style={{
                transform: `translate(${pos.x}px, ${pos.y}px)`,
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
              onMouseEnter={() => setHoveredChakraId(pos.config.id)}
              onMouseLeave={() => setHoveredChakraId(null)}
              onClick={() => handleChakraClick(pos.config)}
            >
              <MandalaComponent
                size={116}
                isHovered={isHovered}
                isTransitioning={isTransitioning}
              />

              {/* Sanskrit Label Tooltip */}
              <AnimatePresence>
                {isHovered && !isTransitioning && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap z-50 pointer-events-none"
                  >
                    <div
                      className="px-3.5 py-2 rounded-xl border backdrop-blur-xl shadow-2xl text-center"
                      style={{
                        backgroundColor: 'rgba(7, 6, 15, 0.94)',
                        borderColor: pos.config.color,
                        boxShadow: `0 0 24px ${pos.config.glowColor}`,
                      }}
                    >
                      <div className="flex items-center justify-center gap-2">
                        <span
                          className="text-xs font-mono font-bold tracking-wider"
                          style={{ color: pos.config.color }}
                        >
                          {pos.sanskritName}
                        </span>
                        <span className="text-[10px] text-cosmic-muted font-mono">
                          · {pos.config.name}
                        </span>
                      </div>
                      <div className="text-xs text-cosmic-text font-medium mt-0.5">
                        {pos.domain}
                      </div>
                      <div className="text-[10px] text-cosmic-muted/80 font-mono mt-0.5">
                        Click to enter realm · spin → expand
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* 4. Expanding Geometric Rings & Portal Transition */}
      <AnimatePresence>
        {transitionStage === 'expanding' && transitioningChakra && (
          <motion.div
            initial={{ scale: 0.2, opacity: 0.85 }}
            animate={{ scale: 35, opacity: 1 }}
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
              boxShadow: `0 0 160px 90px ${transitioningChakra.glowColor}, inset 0 0 70px ${transitioningChakra.color}`,
              background: `radial-gradient(circle, ${transitioningChakra.color} 35%, ${transitioningChakra.glowColor} 70%, transparent 100%)`,
            }}
          >
            <div
              className="w-full h-full rounded-full border-2 border-white/90 animate-ping"
              style={{ animationDuration: '0.4s' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
