'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter } from 'next/navigation';
import { CHAKRAS, ChakraConfig } from '@/types/chakra';

interface ChakraSunsProps {
  isAligned: boolean;
  onSelectSun?: (chakra: ChakraConfig) => void;
}

export default function ChakraSuns({ isAligned, onSelectSun }: ChakraSunsProps) {
  const router = useRouter();
  const [hoveredSunId, setHoveredSunId] = useState<string | null>(null);
  const [transitioningChakra, setTransitioningChakra] = useState<ChakraConfig | null>(null);
  const [transitionStage, setTransitionStage] = useState<'idle' | 'spinning' | 'expanding'>('idle');
  const [orbitAngle, setOrbitAngle] = useState(0);

  // Orbit loop (only runs when not aligned and not transitioning)
  useEffect(() => {
    if (isAligned || transitionStage !== 'idle') return;

    let animId: number;
    let lastTime = performance.now();

    const updateOrbit = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      // 1 revolution per ~55 seconds => (2 * PI) / 55 rad/sec
      setOrbitAngle((prev) => (prev + delta * ((2 * Math.PI) / 55)) % (2 * Math.PI));
      animId = requestAnimationFrame(updateOrbit);
    };

    animId = requestAnimationFrame(updateOrbit);
    return () => cancelAnimationFrame(animId);
  }, [isAligned, transitionStage]);

  // Handle Sun Click: Spin -> Expand -> Navigate
  const handleSunClick = (chakra: ChakraConfig) => {
    if (transitionStage !== 'idle') return;

    onSelectSun?.(chakra);
    setTransitioningChakra(chakra);
    setTransitionStage('spinning');

    // Spin for 600ms, then expand
    setTimeout(() => {
      setTransitionStage('expanding');
      // Expand for 500ms, then route
      setTimeout(() => {
        router.push(chakra.route);
      }, 550);
    }, 600);
  };

  // Skip transition with Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && transitioningChakra) {
        router.push(transitioningChakra.route);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [transitioningChakra, router]);

  // Radius for the circular orbit
  const orbitRadius = 240;

  // Spinal vertical offsets (centered at y=0)
  // Crown: -190, 3rdEye: -125, Throat: -60, Heart: 5, Solar: 70, Sacral: 135, Root: 200
  const spinalYOffsets: Record<string, number> = {
    crown: -190,
    thirdeye: -125,
    throat: -60,
    heart: 5,
    solar: 70,
    sacral: 135,
    root: 200,
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
      {/* The 7 Chakra Suns */}
      {CHAKRAS.map((chakra, index) => {
        const isHovered = hoveredSunId === chakra.id;
        const isTransitioning = transitioningChakra?.id === chakra.id;
        const isOtherDimmed = transitioningChakra !== null && !isTransitioning;

        // Position calculation
        const baseAngle = (index / CHAKRAS.length) * Math.PI * 2;
        const currentAngle = orbitAngle + baseAngle;
        const orbitalX = Math.cos(currentAngle) * orbitRadius;
        const orbitalY = Math.sin(currentAngle) * (orbitRadius * 0.75); // Slight ellipse

        const targetX = isAligned ? 0 : orbitalX;
        const targetY = isAligned ? (spinalYOffsets[chakra.id] ?? 0) : orbitalY;

        return (
          <motion.div
            key={chakra.id}
            className="absolute pointer-events-auto cursor-pointer flex items-center group"
            style={{ originX: 0.5, originY: 0.5 }}
            animate={{
              x: targetX,
              y: targetY,
              scale: isTransitioning
                ? transitionStage === 'spinning'
                  ? 1.4
                  : 1
                : isOtherDimmed
                ? 0.4
                : isHovered
                ? 1.25
                : 1,
              opacity: isOtherDimmed ? 0.15 : 1,
            }}
            transition={{
              type: 'spring',
              stiffness: 280,
              damping: 26,
              mass: 0.8,
            }}
            onMouseEnter={() => setHoveredSunId(chakra.id)}
            onMouseLeave={() => setHoveredSunId(null)}
            onClick={() => handleSunClick(chakra)}
            role="button"
            tabIndex={0}
            aria-label={`${chakra.name} chakra: ${chakra.sectionTitle}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleSunClick(chakra);
              }
            }}
          >
            {/* The Sun Orb Itself */}
            <motion.div
              className="relative flex items-center justify-center w-8 h-8 rounded-full"
              animate={
                isTransitioning && transitionStage === 'spinning'
                  ? { rotate: 1080 }
                  : { rotate: 0 }
              }
              transition={
                isTransitioning && transitionStage === 'spinning'
                  ? { duration: 0.6, ease: 'easeIn' }
                  : { duration: 0.2 }
              }
            >
              {/* Outer Pulsing Glow */}
              <div
                className="absolute inset-[-14px] rounded-full blur-md transition-opacity duration-300"
                style={{
                  backgroundColor: chakra.color,
                  opacity: isHovered || isTransitioning ? 0.95 : 0.45,
                }}
              />

              {/* Core Sun Disc */}
              <div
                className="relative z-10 w-full h-full rounded-full border border-white/60 shadow-lg flex items-center justify-center transition-transform duration-300"
                style={{
                  backgroundColor: chakra.color,
                  boxShadow: `0 0 20px ${chakra.color}, 0 0 8px #ffffff`,
                }}
              >
                {/* Center White Hotspot */}
                <div className="w-2.5 h-2.5 rounded-full bg-white/90 shadow-[0_0_6px_#ffffff]" />
              </div>
            </motion.div>

            {/* Hover Preview Label (Only visible when aligned along spine) */}
            <AnimatePresence>
              {isAligned && isHovered && !transitioningChakra && (
                <motion.div
                  initial={{ opacity: 0, x: 12, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 20, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: 8, filter: 'blur(4px)' }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-full ml-2 whitespace-nowrap z-30 pointer-events-none"
                >
                  <div
                    className="px-3 py-1.5 rounded-lg border backdrop-blur-md shadow-2xl"
                    style={{
                      backgroundColor: 'rgba(7, 6, 15, 0.88)',
                      borderColor: chakra.color,
                      boxShadow: `0 0 16px ${chakra.glowColor}`,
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
                      {chakra.tagline}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}

      {/* Full-Screen Expanding Iris Disc on Selection */}
      <AnimatePresence>
        {transitionStage === 'expanding' && transitioningChakra && (
          <motion.div
            initial={{ scale: 0, opacity: 0.9 }}
            animate={{ scale: 65, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1], // Cubic bezier smooth ease-out
            }}
            className="fixed rounded-full pointer-events-none z-50"
            style={{
              width: '60px',
              height: '60px',
              backgroundColor: transitioningChakra.color,
              boxShadow: `0 0 100px 50px ${transitioningChakra.color}`,
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
