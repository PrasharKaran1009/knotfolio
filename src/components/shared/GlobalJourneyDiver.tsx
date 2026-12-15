'use client';

import React, { useEffect, useRef, useState } from 'react';
import { DiverCharacter } from '@/components/reusable';
import type { DiverState } from '@/components/reusable';
import { useActiveSectionTheme } from '@/hooks/useActiveSectionTheme';
import { DOCK_SCENE } from '@/config/theme';
import type { DepthPageId } from '@/config/theme';

const SCENE_W = DOCK_SCENE.width;
const SCENE_H = DOCK_SCENE.height;
const PLUNGE_SCENE_X = DOCK_SCENE.plungeX;

type JourneyPhase = 'normal' | 'suction' | 'unconscious' | 'waking' | 'landed';

interface AdvanceDetail {
  fromId: DepthPageId;
  toId: DepthPageId;
}

/**
 * Single Persistent Viewport Diver (Pages 01 -> 07):
 * - Page 00 <-> 01: Strict mutex with dock diver + single-point convergence on scroll-up.
 * - Pages 01 -> 03: Fluid underwater swim, brief thrusters on scroll, stops when reading.
 * - Page 04 (Wormhole): Respects wherever the user drops/places it (never snaps back to center),
 *   panicking upward at 100% Green thrust with `!`/`!!` cues. Advancing triggers cinematic suction
 *   into the bottom wormhole mouth.
 * - Page 05 (Outer Space): Ejected from upper-right receding wormhole in supine back-down zero-G
 *   unconscious drift (~160 deg). Advancing triggers `?`/`??` wake-up, righting & Yellow thrusters.
 * - Page 06 (Planet Approach): Calm space cruise watching the rocky planet.
 * - Page 07 (Volcanic World): Controlled Red retro-thruster descent -> stands firmly on the rocky
 *   planetary ground (`state="land"`, `showShadow=true`, zero flying/diving).
 */
export default function GlobalJourneyDiver() {
  const { activeId, accentHex } = useActiveSectionTheme();
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const [visible, setVisible] = useState(false);
  const [interaction, setInteraction] = useState<'free' | 'grabbed' | 'thrown'>('free');
  const [phase, setPhase] = useState<JourneyPhase>('normal');
  const [scrollThrustDir, setScrollThrustDir] = useState<-1 | 0 | 1>(0);
  const [lookX, setLookX] = useState(0.2);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [thrustPower, setThrustPower] = useState(0);
  const [diverSize, setDiverSize] = useState(90);

  const activeIdRef = useRef<DepthPageId | null>(activeId);
  const prevActiveIdRef = useRef<DepthPageId | null>(null);
  const phaseRef = useRef<JourneyPhase>(phase);
  const interactionRef = useRef<'free' | 'grabbed' | 'thrown'>(interaction);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    interactionRef.current = interaction;
  }, [interaction]);

  // Mount-only: guarantee every full page refresh starts cleanly at the Page 00 Homepage
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const sRef = useRef({
    x: 260,
    y: 120,
    vx: 0,
    vy: 0,
    angle: 0,
    angVel: 0,
    scale: 1,
    anchorX: 260,
    anchorY: 260,
    dragging: false,
    lastPx: 0,
    lastPy: 0,
    isActive: false,
    lastScrollY: 0,
    scrollBoostEndMs: 0,
    scrollDir: 0 as -1 | 0 | 1,
    facing: 1 as 1 | -1,
    suctionStartMs: 0,
    suctionTargetId: null as DepthPageId | null,
    wakeStartMs: 0,
    wakeTargetId: null as DepthPageId | null,
  });

  // React to section transitions cleanly
  useEffect(() => {
    const prev = prevActiveIdRef.current;
    prevActiveIdRef.current = activeId;
    activeIdRef.current = activeId;

    const s = sRef.current;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;

    if (activeId === 'projects') {
      // Lock panic anchor to wherever the diver currently is (never force to center!)
      s.anchorX = Math.max(72, Math.min(vw - 72, s.x));
      s.anchorY = Math.max(vh * 0.22, Math.min(vh * 0.72, s.y));
      s.scale = 1;
      if (phaseRef.current !== 'suction') {
        setPhase('normal');
      }
    } else if (activeId === 'docs') {
      // Page 05 Emergence: spit straight out of the top-center connected wormhole mouth, lying HORIZONTALLY
      s.scale = 1;
      if (prev === 'projects' || phaseRef.current === 'suction' || prev === null) {
        s.x = vw * 0.5;
        s.y = vh * 0.12;
        s.vx = -0.75;
        s.vy = 0.5;
        s.angle = -92; // true horizontal lying-down posture in zero-G
        s.angVel = 0.1;
      }
      setPhase('unconscious');
      setThrustPower(0);
    } else if (activeId === 'achievements') {
      s.scale = 1;
      // Start toward left-mid space and travel HORIZONTALLY toward the distant rocky planet on the right
      if (prev === 'docs' || prev === null) {
        s.x = Math.min(s.x, vw * 0.24);
        s.y = vh * 0.44;
        s.vx = 0.35;
        s.vy = 0;
      }
      if (phaseRef.current === 'unconscious') {
        s.wakeStartMs = performance.now();
        s.wakeTargetId = null;
        setPhase('waking');
        setThrustPower(0.82);
      } else if (phaseRef.current !== 'waking') {
        setPhase('normal');
      }
    } else if (activeId === 'contact') {
      s.scale = 1;
      // Prepare for controlled descent & standing on volcanic planet
      s.vx *= 0.2;
      s.vy = Math.max(1.8, s.vy);
      setPhase('normal');
    } else {
      s.scale = 1;
      if (phaseRef.current !== 'normal') {
        setPhase('normal');
      }
    }
  }, [activeId]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const computePlungeScreenX = () => {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      const isPhone = vw < 640;
      const posX = isPhone ? 0.04 : 0.5;
      const scale = Math.max(vw / SCENE_W, vh / SCENE_H);
      const renderedW = SCENE_W * scale;
      const offsetX = (vw - renderedW) * posX;
      return Math.max(64, Math.min(vw - 64, offsetX + PLUNGE_SCENE_X * scale));
    };

    const syncSize = () => {
      const vw = window.innerWidth;
      setDiverSize(vw < 640 ? 58 : vw < 1024 ? 74 : 90);
    };

    // Listen to per-page downward-arrow navigation button so diver plays its signature transition
    const onAdvanceSection = (e: Event) => {
      const detail = (e as CustomEvent<AdvanceDetail>).detail;
      if (!detail) return;
      const s = sRef.current;

      const scrollToNext = () => {
        const target = document.getElementById(detail.toId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };

      if (prefersReducedMotion) {
        scrollToNext();
        return;
      }

      if (detail.fromId === 'projects' && detail.toId === 'docs') {
        // Cinematic Wormhole Suction into bottom vortex -> then transition to Page 05 Space!
        s.dragging = false;
        s.suctionStartMs = performance.now();
        s.suctionTargetId = detail.toId;
        setInteraction('free');
        setPhase('suction');
        setThrustPower(0.65);
        return;
      }

      if (detail.fromId === 'docs' && detail.toId === 'achievements') {
        // Wake up with `?` / `??` confusion cues, right body, ignite Yellow thrusters -> scroll to Page 06
        s.dragging = false;
        s.wakeStartMs = performance.now();
        s.wakeTargetId = detail.toId;
        setInteraction('free');
        setPhase('waking');
        setThrustPower(0.88);
        return;
      }

      // Standard thruster dive-down animation for Pages 01->02, 02->03, 03->04, 06->07
      s.scrollDir = 1;
      s.scrollBoostEndMs = performance.now() + 520;
      s.vy += 1.8;
      setScrollThrustDir(1);
      setThrustPower(0.84);
      scrollToNext();
    };

    const onScroll = () => {
      const vh = window.innerHeight || 800;
      const handoffY = Math.max(290, vh * 0.50);
      const sy = window.scrollY;
      const deltaY = sy - sRef.current.lastScrollY;
      sRef.current.lastScrollY = sy;

      const s = sRef.current;
      const shouldShow = sy >= handoffY;

      if (shouldShow && !s.isActive) {
        s.isActive = true;
        s.x = computePlungeScreenX();
        s.y = Math.min(130, vh * 0.15);
        s.vx = 0.35;
        s.vy = prefersReducedMotion ? 0 : 3.2;
        s.angle = prefersReducedMotion ? 0 : 24;
        s.angVel = 0;
        s.scale = 1;
        setVisible(true);
      } else if (!shouldShow && s.isActive) {
        s.isActive = false;
        s.dragging = false;
        s.scale = 1;
        setVisible(false);
        setScrollThrustDir(0);
        setThrustPower(0);
        setInteraction('free');
        setPhase('normal');
        return;
      }

      if (
        shouldShow &&
        !s.dragging &&
        !prefersReducedMotion &&
        Math.abs(deltaY) > 3 &&
        phaseRef.current !== 'suction' &&
        phaseRef.current !== 'unconscious' &&
        phaseRef.current !== 'waking' &&
        activeIdRef.current !== 'projects' &&
        activeIdRef.current !== 'contact'
      ) {
        const dir: 1 | -1 = deltaY > 0 ? 1 : -1;
        s.scrollDir = dir;
        s.scrollBoostEndMs = performance.now() + 260;
        s.vy += Math.max(-1.2, Math.min(1.2, deltaY * 0.012));
        setScrollThrustDir(dir);
        setThrustPower(0.78);
      }
    };

    const tick = (ms: number) => {
      const s = sRef.current;
      const wrap = wrapRef.current;
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      const t = ms * 0.001;

      if (wrap && s.isActive) {
        const sec = activeIdRef.current;
        const curPhase = phaseRef.current;
        const isWormhole = sec === 'projects';
        const isDeepwater = sec === 'experience';
        const isSpace = sec === 'docs';
        const isPlanet = sec === 'achievements';
        const isVolcano = sec === 'contact';
        const isScrollBoosting = !prefersReducedMotion && ms < s.scrollBoostEndMs;

        if (!isScrollBoosting && s.scrollDir !== 0) {
          s.scrollDir = 0;
          setScrollThrustDir(0);
          if (!isWormhole && curPhase !== 'waking' && curPhase !== 'suction') {
            setThrustPower(0);
          }
        }

        let targetAngle = 0;

        if (!s.dragging && !prefersReducedMotion) {
          const handoffY = Math.max(290, vh * 0.50);
          const nearReturnZone = window.scrollY < handoffY + vh * 0.42 && s.scrollDir === -1;

          if (curPhase === 'suction') {
            // CINEMATIC WORMHOLE SUCTION (Page 04 -> Page 05) into bottom-center connected mouth
            const elapsed = (ms - s.suctionStartMs) / 920; // 0 -> 1 over ~0.92s
            const p = Math.min(1, Math.max(0, elapsed));
            const holeX = vw * 0.5;
            const holeY = vh * 0.99;

            // Spiral inward toward event horizon while tumbling & shrinking
            const spiralX = Math.cos(p * Math.PI * 3.5) * (1 - p) * 58;
            s.x += (holeX + spiralX - s.x) * (0.09 + p * 0.14);
            s.y += (holeY - s.y) * (0.08 + p * 0.16);
            s.scale = Math.max(0.24, 1 - p * 0.76);
            s.angle += 15 + p * 18; // rapid uncontrollable tumble

            if (p >= 1) {
              const targetId = s.suctionTargetId;
              s.suctionTargetId = null;
              s.scale = 1;
              if (targetId) {
                const el = document.getElementById(targetId);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
              // Immediately spit straight out of the connected top-center mouth on Page 05!
              s.x = vw * 0.5;
              s.y = vh * 0.12;
              s.vx = -0.75;
              s.vy = 0.5;
              s.angle = -92;
              s.angVel = 0.1;
              setPhase('unconscious');
              setThrustPower(0);
            }
          } else if (curPhase === 'waking') {
            // PAGE 05 -> 06 WAKE UP WITH CONFUSION (`?` / `??`) & THRUSTER IGNITION
            const elapsed = (ms - s.wakeStartMs) / 950;
            const p = Math.min(1, Math.max(0, elapsed));

            // Right body from supine back to upright (0 deg) while igniting Yellow thrusters
            targetAngle = 0;
            s.vx += (0.8 - s.vx) * 0.06;
            s.vy += (p > 0.45 ? 1.8 : -0.4 - s.vy) * 0.08;
            s.x += s.vx;
            s.y += s.vy;
            s.scale = 1;

            if (p >= 0.48 && s.wakeTargetId) {
              const targetId = s.wakeTargetId;
              s.wakeTargetId = null;
              const el = document.getElementById(targetId);
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            if (p >= 1) {
              setPhase('normal');
              setThrustPower(0);
            }
          } else if (nearReturnZone) {
            // Single-point convergence back to Page 00 dock plunge spot
            const targetX = computePlungeScreenX();
            const targetY = Math.min(110, vh * 0.14);
            s.vx += (targetX - s.x) * 0.022;
            s.vy += (targetY - s.y) * 0.022;
            s.vx *= 0.86;
            s.vy *= 0.86;
            s.x += s.vx;
            s.y += s.vy;
            s.scale = 1;
            targetAngle = Math.max(-35, Math.min(35, s.vx * 2.5));
          } else if (isWormhole) {
            // PAGE 04 WORMHOLE PANIC:
            // Respects wherever the user placed the diver (`anchorX`, `anchorY`) — NEVER pulls back to center!
            // Panics in place, firing thrusters upward at 100% while shivering & struggling against downward tug.
            const tugY = Math.sin(t * 2.6) * 14 + Math.cos(t * 5.2) * 4;
            const shiverX = Math.sin(t * 9.5) * 4.5;
            s.vx += (s.anchorX + shiverX - s.x) * 0.08;
            s.vy += (s.anchorY + tugY - s.y) * 0.07;
            s.vx *= 0.82;
            s.vy *= 0.82;
            s.x += s.vx;
            s.y += s.vy;
            s.scale = 1;

            targetAngle = Math.sin(t * 15) * 8;
            setThrustPower((prev) => (prev !== 1 ? 1 : prev));
          } else if (isSpace && curPhase === 'unconscious') {
            // PAGE 05 OUTER SPACE: Unconscious zero-G free float with back facing down (~150°–195°)
            s.vx *= 0.994;
            s.vy *= 0.994;
            // Keep gentle endless zero-G drift alive
            s.vx += Math.sin(t * 0.25) * 0.012;
            s.vy += Math.cos(t * 0.21) * 0.01;
            s.x += s.vx;
            s.y += s.vy;
            s.scale = 1;

            const padX = 64;
            const padTop = 78;
            const padBottom = 92;
            if (s.x < padX) {
              s.x = padX;
              s.vx = Math.abs(s.vx) * 0.85 + 0.15;
            } else if (s.x > vw - padX) {
              s.x = vw - padX;
              s.vx = -Math.abs(s.vx) * 0.85 - 0.15;
            }
            if (s.y < padTop) {
              s.y = padTop;
              s.vy = Math.abs(s.vy) * 0.85 + 0.1;
            } else if (s.y > vh - padBottom) {
              s.y = vh - padBottom;
              s.vy = -Math.abs(s.vy) * 0.85 - 0.1;
            }

            // Slow weightless HORIZONTAL lying-down float (-92° ± 18°, flat on its back/side)
            targetAngle = -92 + Math.sin(t * 0.55) * 18;
          } else if (isVolcano) {
            // PAGE 07 VOLCANIC WORLD: Gravity descends diver smoothly onto the rocky ground -> stands firmly!
            const groundY = vh - (vw < 640 ? 114 : 62);
            s.scale = 1;

            if (s.y < groundY - 2) {
              // Controlled retro-braking descent under planetary gravity
              s.vy += 0.18;
              s.vy *= 0.92;
              s.vx *= 0.92;
              s.x = Math.max(64, Math.min(vw - 64, s.x + s.vx));
              s.y = Math.min(groundY, s.y + s.vy);
              targetAngle = Math.max(-14, Math.min(14, s.vx * 2));
              setThrustPower((prev) => (prev !== 0.72 ? 0.72 : prev));
              if (curPhase === 'landed') setPhase('normal');
            } else {
              // Touchdown! Stand steadily on the volcanic planet surface observing the volcano
              s.y = groundY;
              s.vx = 0;
              s.vy = 0;
              targetAngle = 0;
              if (s.facing !== 1) {
                s.facing = 1;
                setFacing(1);
              }
              if (curPhase !== 'landed') {
                setPhase('landed');
                setThrustPower(0);
              }
            }
          } else if (isPlanet) {
            // PAGE 06 PLANET APPROACH: Gentle slow horizontal space cruise toward the distant rocky planet
            const targetPlanetX = vw * 0.72;
            const targetPlanetY = vh * 0.50 + Math.sin(t * 0.55) * 14;
            const dx = targetPlanetX - s.x;
            const dy = targetPlanetY - s.y;

            s.vx += Math.max(-0.022, Math.min(0.026, dx * 0.00024));
            s.vy += Math.max(-0.018, Math.min(0.018, dy * 0.00045));
            s.vx *= 0.968;
            s.vy *= 0.968;
            s.x = Math.max(58, Math.min(vw - 88, s.x + s.vx));
            s.y = Math.max(78, Math.min(vh - 96, s.y + s.vy));
            s.scale = 1;

            if (s.facing !== 1) {
              s.facing = 1;
              setFacing(1);
            }
            targetAngle = 82 + Math.sin(t * 0.75) * 4;
            const cruiseThrust = 0.44 + Math.sin(t * 1.8) * 0.1;
            setThrustPower((prev) => (Math.abs(prev - cruiseThrust) > 0.06 ? cruiseThrust : prev));
          } else {
            // Pages 01-03 (Water) — calm, unhurried gliding with gentle margin bias so it avoids blocking card buttons
            const wanderX = Math.sin(t * 0.32) * 0.036 + Math.cos(t * 0.18) * 0.016;
            const wanderY = Math.cos(t * 0.38) * 0.022 + (isDeepwater ? 0.014 : 0);
            const inCardCore =
              vw >= 1024 &&
              s.x > vw * 0.22 &&
              s.x < vw * 0.78 &&
              s.y > vh * 0.24 &&
              s.y < vh * 0.78 &&
              interactionRef.current !== 'thrown';
            const marginNudgeX = inCardCore ? (s.x < vw * 0.5 ? -0.028 : 0.028) : 0;

            s.vx += wanderX + marginNudgeX;
            s.vy += wanderY;
            s.vx *= 0.968;
            s.vy *= 0.968;

            const maxSpd = 7.5;
            const spd = Math.hypot(s.vx, s.vy);
            if (spd > maxSpd) {
              s.vx = (s.vx / spd) * maxSpd;
              s.vy = (s.vy / spd) * maxSpd;
            }

            s.x += s.vx;
            s.y += s.vy;
            s.scale = 1;

            const padX = 52;
            const padTop = 64;
            const padBottom = 72;
            if (s.x < padX) {
              s.x = padX;
              s.vx = Math.abs(s.vx) * 0.55 + 0.18;
            } else if (s.x > vw - padX) {
              s.x = vw - padX;
              s.vx = -Math.abs(s.vx) * 0.55 - 0.18;
            }
            if (s.y < padTop) {
              s.y = padTop;
              s.vy = Math.abs(s.vy) * 0.52 + 0.14;
            } else if (s.y > vh - padBottom) {
              s.y = vh - padBottom;
              s.vy = -Math.abs(s.vy) * 0.52 - 0.14;
            }

            if (isScrollBoosting) {
              targetAngle = s.scrollDir === 1 ? s.facing * 42 : -s.facing * 26;
            } else {
              const curiousDeepTilt = isDeepwater ? s.facing * 12 : 0;
              const bankFromVx = Math.max(-85, Math.min(85, s.vx * 16));
              const pitchFromVy = Math.max(-35, Math.min(40, s.vy * 6.5 * s.facing));
              targetAngle = Math.max(-88, Math.min(88, curiousDeepTilt + bankFromVx + pitchFromVy));
            }

            if (Math.abs(s.vx) > 0.3) {
              const nextFacing: 1 | -1 = s.vx > 0 ? 1 : -1;
              if (nextFacing !== s.facing) {
                s.facing = nextFacing;
                setFacing(nextFacing);
              }
            }

            if (!isScrollBoosting) {
              const nextThrust = spd > 3.2 ? Math.min(0.75, (spd - 3.0) * 0.16) : 0;
              setThrustPower((prev) => (Math.abs(prev - nextThrust) > 0.06 ? nextThrust : prev));
            }

            if (spd < 0.65 && interactionRef.current === 'thrown') {
              setInteraction('free');
            }
          }
        } else if (s.dragging) {
          targetAngle = Math.max(-82, Math.min(82, s.vx * 5.2 + s.vy * 1.2));
        }

        if (curPhase !== 'suction') {
          const springK = s.dragging || isScrollBoosting || isWormhole || curPhase === 'waking' ? 0.14 : 0.065;
          s.angVel = (s.angVel + (targetAngle - s.angle) * springK) * 0.84;
          s.angle += s.angVel;
        }

        wrap.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) translate3d(-50%, -50%, 0) rotate(${s.angle.toFixed(1)}deg) scale(${s.scale.toFixed(3)})`;
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!sRef.current.isActive || sRef.current.dragging) return;
      const vw = window.innerWidth || 1280;
      const relX = (e.clientX - sRef.current.x) / Math.max(180, vw * 0.35);
      setLookX(Math.max(-1, Math.min(1, relX)));
    };

    syncSize();
    sRef.current.lastScrollY = window.scrollY;
    onScroll();
    rafId = window.requestAnimationFrame(tick);

    window.addEventListener('resize', syncSize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('knotfolio:advance-section', onAdvanceSection);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('knotfolio:advance-section', onAdvanceSection);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phaseRef.current === 'suction') return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    sRef.current.dragging = true;
    sRef.current.lastPx = e.clientX;
    sRef.current.lastPy = e.clientY;
    sRef.current.vx = 0;
    sRef.current.vy = 0;
    setInteraction('grabbed');
    setThrustPower(activeIdRef.current === 'projects' ? 0.9 : 0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!sRef.current.dragging) return;
    const dx = e.clientX - sRef.current.lastPx;
    const dy = e.clientY - sRef.current.lastPy;
    sRef.current.x += dx;
    sRef.current.y += dy;
    sRef.current.vx = dx * 0.45;
    sRef.current.vy = dy * 0.45;
    sRef.current.lastPx = e.clientX;
    sRef.current.lastPy = e.clientY;
    if (Math.abs(dx) > 1.2) {
      const nextFacing: 1 | -1 = dx > 0 ? 1 : -1;
      if (nextFacing !== sRef.current.facing) {
        sRef.current.facing = nextFacing;
        setFacing(nextFacing);
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!sRef.current.dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    sRef.current.dragging = false;

    // On Page 04, remember EXACTLY where the user placed the diver so it stays panicking right there!
    if (activeIdRef.current === 'projects') {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      sRef.current.anchorX = Math.max(64, Math.min(vw - 64, sRef.current.x));
      sRef.current.anchorY = Math.max(88, Math.min(vh - 96, sRef.current.y));
      setInteraction('free');
      return;
    }

    // On Page 07, releasing lets planetary gravity gently land it back onto the surface
    if (activeIdRef.current === 'contact') {
      setPhase('normal');
      setInteraction('free');
      return;
    }

    const spd = Math.hypot(sRef.current.vx, sRef.current.vy);
    setInteraction(spd > 2.0 ? 'thrown' : 'free');
  };

  const isWormholePanic = activeId === 'projects' && phase !== 'suction' && interaction !== 'grabbed';
  const isWakingUp = phase === 'waking';
  const isLanded = activeId === 'contact' && phase === 'landed' && interaction !== 'grabbed';

  const activeState: DiverState =
    interaction === 'grabbed'
      ? 'grabbed'
      : phase === 'suction'
        ? 'tumble'
        : isWormholePanic
          ? 'panic'
          : isWakingUp
            ? 'wake'
            : activeId === 'docs' && phase === 'unconscious'
              ? 'unconscious'
              : isLanded
                ? 'land'
                : interaction === 'thrown'
                  ? 'thrown'
                  : scrollThrustDir !== 0
                    ? 'thrust'
                    : activeId === 'foundations' || activeId === 'experience' || activeId === 'achievements'
                      ? 'look'
                      : 'swim';

  const effectiveThrust =
    isWormholePanic
      ? 1
      : isLanded || (activeId === 'docs' && phase === 'unconscious')
        ? 0
        : isWakingUp
          ? 0.88
          : thrustPower;

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      <div
        ref={wrapRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="img"
        aria-label="Interactive chibi diver — drag to move aside"
        title="Drag or toss to move diver aside"
        className="pointer-events-auto absolute top-0 left-0 p-3 cursor-grab active:cursor-grabbing select-none will-change-transform"
        style={{ touchAction: 'none' }}
      >
        {/* Expressive Panic Floating Cues (! / !!) on Page 04 Wormhole */}
        {isWormholePanic && (
          <div className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 w-14 h-9">
            <span
              className="animate-panic-pop absolute left-1 top-2 text-[13px] font-mono font-extrabold leading-none"
              style={{ color: accentHex, animationDelay: '0s' }}
            >
              !
            </span>
            <span
              className="animate-panic-pop absolute left-6 top-0.5 text-[14px] font-mono font-extrabold text-ivory leading-none"
              style={{ animationDelay: '0.45s' }}
            >
              !!
            </span>
            <span
              className="animate-panic-pop absolute right-1 top-2.5 text-[12px] font-mono font-extrabold leading-none"
              style={{ color: accentHex, animationDelay: '0.9s' }}
            >
              !
            </span>
          </div>
        )}

        {/* Expressive Confusion Floating Cues (? / ??) when waking up in Outer Space (Page 05 -> 06) */}
        {isWakingUp && (
          <div className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 w-14 h-9">
            <span
              className="animate-panic-pop absolute left-1 top-2 text-[13px] font-mono font-extrabold leading-none"
              style={{ color: accentHex, animationDelay: '0s' }}
            >
              ?
            </span>
            <span
              className="animate-panic-pop absolute left-6 top-0.5 text-[14px] font-mono font-extrabold text-ivory leading-none"
              style={{ animationDelay: '0.28s' }}
            >
              ??
            </span>
            <span
              className="animate-panic-pop absolute right-1 top-2.5 text-[12px] font-mono font-extrabold leading-none"
              style={{ color: accentHex, animationDelay: '0.55s' }}
            >
              ?
            </span>
          </div>
        )}

        <DiverCharacter
          state={activeState}
          accentColor={accentHex}
          lookX={lookX}
          thrustPower={effectiveThrust}
          facing={facing}
          size={diverSize}
          showShadow={isLanded}
        />
      </div>
    </div>
  );
}
