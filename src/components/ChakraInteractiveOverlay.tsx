'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { CHAKRAS, ChakraConfig } from '@/types/chakra';

interface Props {
  onSelectChakra?: (chakra: ChakraConfig) => void;
  selectedChakraId?: string | null;
}

export default function ChakraInteractiveOverlay({ onSelectChakra, selectedChakraId }: Props) {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeChakra, setActiveChakra] = useState<ChakraConfig | null>(null);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cleanup pending navigation timer strictly on unmount (never on activeChakra state updates)
  useEffect(() => {
    return () => {
      if (navTimerRef.current) {
        clearTimeout(navTimerRef.current);
        navTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!activeChakra) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (navTimerRef.current) {
          clearTimeout(navTimerRef.current);
          navTimerRef.current = null;
        }
        router.push(activeChakra.route);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [activeChakra, router]);

  const handleSelect = (chakra: ChakraConfig) => {
    if (activeChakra) return;
    setActiveChakra(chakra);
    if (onSelectChakra) onSelectChakra(chakra);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      router.push(chakra.route);
      return;
    }

    navTimerRef.current = setTimeout(() => {
      router.push(chakra.route);
    }, 850);
  };

  const handleKeyDown = (e: React.KeyboardEvent, chakra: ChakraConfig) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelect(chakra);
    }
  };

  const isTransitioning = activeChakra !== null || selectedChakraId !== null;

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-20">
      {/* 7 Sacred Chakra Mandala Nodes powered by single canonical CHAKRAS registry */}
      {CHAKRAS.map((chakra) => {
        const isHovered = hoveredId === chakra.id;
        const isSelected = activeChakra?.id === chakra.id || selectedChakraId === chakra.id;
        const isFaded = isTransitioning && !isSelected;

        return (
          <div
            key={chakra.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer pointer-events-auto rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            style={{
              left: `${chakra.xPercent}%`,
              top: `${chakra.yPercent}%`,
              width: '7.73%',
              aspectRatio: '1 / 1',
              zIndex: isSelected ? 60 : isHovered ? 40 : 25,
            }}
            onMouseEnter={() => !isTransitioning && setHoveredId(chakra.id)}
            onMouseLeave={() => !isTransitioning && setHoveredId(null)}
            onFocus={() => !isTransitioning && setHoveredId(chakra.id)}
            onBlur={() => !isTransitioning && setHoveredId(null)}
            onClick={() => handleSelect(chakra)}
            onKeyDown={(e) => handleKeyDown(e, chakra)}
            role="button"
            tabIndex={0}
            aria-label={`${chakra.name} Chakra (${chakra.sanskrit}) - ${chakra.domain}`}
          >
            {/* 1. Zero-Filter Radial Ambient Halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-[28%] rounded-full pointer-events-none transition-all duration-300"
              style={{
                background: `radial-gradient(circle, ${chakra.glowColor} 0%, ${chakra.color}22 38%, transparent 70%)`,
                opacity: isSelected ? 0.95 : isHovered ? 1 : isFaded ? 0.1 : 0.65,
                transform: isHovered ? 'scale(1.18)' : 'scale(1)',
              }}
            />

            {/* 2. Concentric Resonance Ring (Hover/Click only) */}
            <AnimatePresence>
              {(isSelected || isHovered) && (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0.7 }}
                  animate={
                    isSelected
                      ? { scale: [1, 4.5], opacity: [0.9, 0] }
                      : { scale: [1, 1.32, 1], opacity: [0.45, 0.85, 0.45] }
                  }
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{
                    duration: isSelected ? 0.8 : 2.2,
                    repeat: isSelected ? 0 : Infinity,
                    ease: 'easeOut',
                  }}
                  className="absolute inset-0 rounded-full border border-dashed pointer-events-none"
                  style={{ borderColor: chakra.color }}
                />
              )}
            </AnimatePresence>

            {/* 3. Click Forward-Dive & Hover Scale Wrapper */}
            <motion.div
              animate={
                isSelected
                  ? {
                      scale: [1, 1.3, 14],
                      rotate: [0, 240 * chakra.idleDirection, 720 * chakra.idleDirection],
                      opacity: [1, 1, 0],
                    }
                  : {
                      scale: isHovered ? 1.12 : isFaded ? 0.65 : 1,
                      opacity: isFaded ? 0.2 : 1,
                    }
              }
              transition={
                isSelected
                  ? { duration: 0.85, ease: [0.16, 1, 0.3, 1] }
                  : { duration: 0.3, ease: 'easeOut' }
              }
              className="relative w-full h-full flex items-center justify-center pointer-events-none"
            >
              {/* Pure CSS Compositor Idle Spin */}
              <div
                className={`w-full h-full flex items-center justify-center ${
                  isSelected
                    ? ''
                    : chakra.idleDirection === 1
                      ? 'animate-chakra-cw'
                      : 'animate-chakra-ccw'
                }`}
                style={{ '--spin-duration': `${chakra.idleDuration}s` } as React.CSSProperties}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={chakra.asset}
                  alt={`${chakra.name} Mandala`}
                  width={320}
                  height={320}
                  decoding="async"
                  className="w-full h-full object-contain select-none"
                  draggable={false}
                />
              </div>
            </motion.div>

            {/* 4. Sacred Tooltip (Hover / Focus) */}
            <AnimatePresence>
              {isHovered && !isTransitioning && (
                <motion.div
                  initial={{ opacity: 0, y: chakra.yPercent > 50 ? -10 : 10, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: chakra.yPercent > 50 ? -6 : 6, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute pointer-events-none flex flex-col items-center justify-center px-3.5 py-2 rounded-xl border border-white/20 bg-[#07050ee6] shadow-2xl whitespace-nowrap z-50"
                  style={{
                    [chakra.yPercent > 50 ? 'bottom' : 'top']: '112%',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: chakra.color }}
                    />
                    <span
                      className="text-xs uppercase tracking-widest font-mono font-medium"
                      style={{ color: chakra.color }}
                    >
                      {chakra.sanskrit}
                    </span>
                    <span className="text-white/40 text-xs">·</span>
                    <span className="text-white text-xs font-display tracking-wide">
                      {chakra.name}
                    </span>
                  </div>
                  <div className="text-[10px] text-white/75 font-sans tracking-wider mt-0.5">
                    {chakra.domain}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      {/* 5. Cinematic Portal Wash on Click */}
      <AnimatePresence>
        {activeChakra && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.45, 0.96] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 pointer-events-none z-50"
            style={{
              background: `radial-gradient(circle at ${activeChakra.xPercent}% ${activeChakra.yPercent}%, ${activeChakra.color} 0%, #040308 75%)`,
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
