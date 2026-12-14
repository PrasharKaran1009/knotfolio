'use client';

import React, { useEffect, useRef, useState } from 'react';
import { DiverCharacter } from '@/components/reusable';
import type { DiverState } from '@/components/reusable';

interface HeroMountainsLayerProps {
  /** True at night -> subtly softens bright dock lantern glare & matches diver exposure */
  isNight?: boolean;
  /** Active Page 00 accent hex (#FF6A00 Solar Day / #EAEFF5 Lunar Night) */
  accentColor?: string;
}

// Natural dimensions of Isolated Mountain Lake Dock Scene.svg & far dock deck anchor
const SCENE_W = 1671;
const SCENE_H = 941;
const DOCK_SEAT_X = 344;
const DOCK_SEAT_Y = 748;

/**
 * Modular Plane 1 (Far Horizon): Isolated Mountain Lake Dock Scene
 * + Pixel-locked humming chibi diver with a fluid, lerped cubic-Bezier dive arc
 *   (smooths stepped mouse-wheel ticks at 60fps, sleeps at 0% CPU when idle).
 */
export default function HeroMountainsLayer({
  isNight = false,
  accentColor = '#FF6A00',
}: HeroMountainsLayerProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [diverPos, setDiverPos] = useState<{
    left: number;
    top: number;
    size: number;
    scale: number;
  } | null>(null);
  const [diveProgress, setDiveProgress] = useState(0);
  const [belowHandoff, setBelowHandoff] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Pixel-lock diver onto the dock plank across all aspect ratios
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const computeSeat = () => {
      const boxW = el.clientWidth;
      const boxH = el.clientHeight;
      if (!boxW || !boxH) return;

      const isPhone = window.innerWidth < 640;
      const posX = isPhone ? 0.04 : 0.5;
      const posY = isPhone ? 0.6 : 0.5;

      const scale = Math.max(boxW / SCENE_W, boxH / SCENE_H);
      const renderedW = SCENE_W * scale;
      const renderedH = SCENE_H * scale;
      const offsetX = (boxW - renderedW) * posX;
      const offsetY = (boxH - renderedH) * posY;

      setDiverPos({
        left: offsetX + DOCK_SEAT_X * scale,
        top: offsetY + DOCK_SEAT_Y * scale,
        size: Math.max(38, Math.min(68, Math.round(60 * scale))),
        scale,
      });
    };

    computeSeat();
    const ro = new ResizeObserver(computeSeat);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Fluid exponentially-smoothed scroll dive progress (sleeps at 0% CPU at rest)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    let targetP = 0;
    let currentP = 0;
    let rafId = 0;

    const getTarget = () => {
      // Exact mutex boundary shared with GlobalJourneyDiver (50vh, min 290px)
      const handoffY = Math.max(290, window.innerHeight * 0.50);
      setBelowHandoff(window.scrollY >= handoffY);
      return Math.max(0, Math.min(1, window.scrollY / handoffY));
    };

    const tick = () => {
      if (mq.matches) {
        currentP = targetP;
        setDiveProgress(currentP);
        rafId = 0;
        return;
      }

      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.0015) {
        currentP = targetP;
        setDiveProgress(currentP);
        rafId = 0;
        return;
      }

      currentP += diff * 0.14;
      setDiveProgress(currentP);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetP = getTarget();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    targetP = getTarget();
    currentP = targetP;
    setDiveProgress(currentP);

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Fluid Cubic-Bezier Leap Trajectory:
  // P0 (0, 0) on dock -> P1 (72, -108) clears railing high -> P2 (148, -82) apex over open lake -> P3 (162, 138) clean plunge
  const scale = diverPos?.scale ?? 1;
  const isDiving = !reducedMotion && diveProgress > 0.14;
  const rawT = Math.max(0, Math.min(1, (diveProgress - 0.14) / 0.68));
  // Smooth S-curve ease on t so take-off and plunge feel weightless & organic
  const t = rawT * rawT * (3 - 2 * rawT);
  const mt = 1 - t;

  const p1x = 74 * scale;
  const p1y = -112 * scale;
  const p2x = 148 * scale;
  const p2y = -76 * scale;
  const p3x = 162 * scale;
  const p3y = 142 * scale;

  const diveDx = reducedMotion
    ? 0
    : 3 * mt * mt * t * p1x + 3 * mt * t * t * p2x + t * t * t * p3x;
  const diveDy = reducedMotion
    ? 0
    : 3 * mt * mt * t * p1y + 3 * mt * t * t * p2y + t * t * t * p3y;

  // Derivative (tangent vector) of the cubic Bezier so diver nose naturally follows the flight arc
  const vx = 3 * mt * mt * p1x + 6 * mt * t * (p2x - p1x) + 3 * t * t * (p3x - p2x);
  const vy = 3 * mt * mt * p1y + 6 * mt * t * (p2y - p1y) + 3 * t * t * (p3y - p2y);
  const tangentDeg = (Math.atan2(vy, vx) * 180) / Math.PI + 64;
  const diveRotate = reducedMotion || !isDiving ? 0 : Math.min(155, Math.max(-22, tangentDeg * Math.min(1, rawT * 2.4)));

  // Strict mutex: NEVER render Page 00 diver when scrollY >= handoffY (GlobalJourneyDiver owns it)
  const diverOpacity = belowHandoff
    ? 0
    : reducedMotion
      ? Math.max(0, 1 - diveProgress * 1.4)
      : diveProgress < 0.78
        ? 1
        : Math.max(0, 1 - (diveProgress - 0.78) / 0.22);

  // Humming musical notes fade out smoothly as soon as scroll dive starts
  const notesOpacity = Math.max(0, 1 - diveProgress / 0.16);

  // 2-Ring Expanding Water Splash Ripple right where the diver plunges into open water
  const splashT = Math.max(0, Math.min(1, (diveProgress - 0.70) / 0.30));
  const splashOpacity =
    !reducedMotion && splashT > 0 && splashT < 1
      ? Math.sin(splashT * Math.PI) * 0.82
      : 0;

  const diverState: DiverState =
    diveProgress <= 0.14 ? 'sit' : diveProgress < 0.56 ? 'thrust' : 'swim';

  return (
    <div ref={wrapRef} className="relative w-full h-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/obsidian/Isolated Mountain Lake Dock Scene.svg"
        alt=""
        className="w-full h-full object-cover object-[4%_60%] sm:object-center select-none transition-[filter] duration-700"
        style={{
          filter: isNight ? 'brightness(0.86) contrast(1.03)' : 'brightness(0.95)',
        }}
        draggable={false}
      />

      {/* Targeted subtle lantern glare softener over the dock posts */}
      <div
        aria-hidden="true"
        className="absolute left-0 bottom-[6%] w-[82%] sm:w-[30%] h-[24%] sm:h-[26%] pointer-events-none transition-opacity duration-700"
        style={{
          opacity: isNight ? 0.52 : 0.22,
          background:
            'radial-gradient(ellipse at 45% 58%, rgba(8, 8, 10, 0.78) 0%, rgba(8, 8, 10, 0.42) 48%, transparent 78%)',
        }}
      />

      {/* Pixel-Locked Humming Chibi Diver + Smooth Cubic-Bezier Dive */}
      {diverPos && diverOpacity > 0.01 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 select-none will-change-transform"
          style={{
            left: `${diverPos.left.toFixed(1)}px`,
            top: `${diverPos.top.toFixed(1)}px`,
            opacity: diverOpacity,
            transform: `translate3d(calc(-50% + ${diveDx.toFixed(1)}px), calc(-76% + ${diveDy.toFixed(1)}px), 0) rotate(${diveRotate.toFixed(1)}deg)`,
            filter: isNight ? 'brightness(0.85) contrast(1.04)' : 'brightness(0.95)',
          }}
        >
          {notesOpacity > 0.02 && (
            <div
              className="absolute -top-4 left-[54%] w-9 h-9 pointer-events-none"
              style={{ opacity: notesOpacity }}
            >
              <span
                className="animate-hum-note absolute left-0 top-2 text-[10px] sm:text-[11px] font-mono leading-none transition-colors duration-500"
                style={{ color: accentColor, animationDelay: '0s' }}
              >
                ♪
              </span>
              <span
                className="animate-hum-note absolute left-3 top-0.5 text-[9px] sm:text-[10px] font-mono text-ivory/80 leading-none"
                style={{ animationDelay: '1.15s' }}
              >
                ♫
              </span>
              <span
                className="animate-hum-note absolute left-1.5 top-3.5 text-[9px] font-mono leading-none transition-colors duration-500"
                style={{ color: accentColor, animationDelay: '2.3s' }}
              >
                ♪
              </span>
            </div>
          )}

          <DiverCharacter
            state={diverState}
            accentColor={accentColor}
            lookX={isDiving ? 0.65 : 0.35}
            thrustPower={isDiving ? 0.48 : 0}
            facing={1}
            size={diverPos.size}
            showShadow={!isDiving}
          />
        </div>
      )}

      {/* 2-Ring Expanding Water Entry Splash Ripple in open lake water below the plunge */}
      {diverPos && splashOpacity > 0.01 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20"
          style={{
            left: `${(diverPos.left + 158 * scale).toFixed(1)}px`,
            top: `${(diverPos.top + 68 * scale).toFixed(1)}px`,
            transform: 'translate3d(-50%, -50%, 0)',
            opacity: splashOpacity,
          }}
        >
          <svg
            width={Math.round(130 * scale)}
            height={Math.round(40 * scale)}
            viewBox="0 0 130 40"
            fill="none"
            className="overflow-visible"
          >
            <ellipse
              cx="65"
              cy="20"
              rx={10 + splashT * 52}
              ry={3 + splashT * 13}
              stroke={accentColor}
              strokeWidth="1.6"
              strokeOpacity="0.85"
            />
            <ellipse
              cx="65"
              cy="20"
              rx={6 + splashT * 30}
              ry={1.8 + splashT * 7.5}
              stroke="#F3E8D5"
              strokeWidth="1.1"
              strokeOpacity="0.65"
            />
          </svg>
        </div>
      )}

      {/* Seamless bottom fade into #080808 directly feeding Page 01 Surface Water */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #080808 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
