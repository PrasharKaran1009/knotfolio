'use client';

import React, { useEffect, useRef } from 'react';

interface HeroMountainMistLayerProps {
  /** True when Sun is visible (day, dawn, dusk) */
  sunVisible?: boolean;
  /** Live Sun horizontal position (0..100%) */
  sunXPercent?: number;
  /** True when Moon is visible (night, dawn, dusk) */
  moonVisible?: boolean;
  /** Live Moon horizontal position (0..100%) */
  moonXPercent?: number;
}

interface MistWisp {
  x: number;
  y: number;
  rx: number;
  ry: number;
  speed: number;
  driftDir: 1 | -1;
  phase: number;
  alpha: number;
  darkCore: boolean;
}

interface DockSmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  age: number;
  life: number;
  peakAlpha: number;
  isDarkSmoke: boolean;
}

/**
 * Unified Lower-Mountain Mist & Dock Smoke Layer (z-[25], strictly below HeroIntroReveal z-40):
 * - Combines wide valley mist + continuous flowing/dissipating bottom-left dock smoke in a SINGLE
 *   2D canvas loop (capped at ~30fps & DPR <= 1.5, auto-paused offscreen via IntersectionObserver).
 * - Morphs spatially between Moonlit Pearl (Moon side) and Electric Orange (Sun side) at Dawn/Dusk,
 *   while lower wisps subtly kiss Section 01 Violet (#B85CFF) at the very bottom edge.
 */
export default function HeroMountainMistLayer({
  sunVisible = true,
  sunXPercent = 50,
  moonVisible = false,
  moonXPercent = 50,
}: HeroMountainMistLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const skyRef = useRef({ sunVisible, sunXPercent, moonVisible, moonXPercent });

  useEffect(() => {
    skyRef.current = { sunVisible, sunXPercent, moonVisible, moonXPercent };
  }, [sunVisible, sunXPercent, moonVisible, moonXPercent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let w = 0;
    let h = 0;

    // 1. Wide valley mist & dark smoky obsidian tendrils
    const wisps: MistWisp[] = [
      { x: 0.14, y: 0.42, rx: 0.26, ry: 0.24, speed: 0.011, driftDir: 1, phase: 0.4, alpha: 0.34, darkCore: true },
      { x: 0.54, y: 0.52, rx: 0.30, ry: 0.26, speed: 0.009, driftDir: -1, phase: 1.9, alpha: 0.32, darkCore: true },
      { x: 0.86, y: 0.46, rx: 0.28, ry: 0.24, speed: 0.013, driftDir: 1, phase: 3.1, alpha: 0.30, darkCore: true },
      { x: 0.08, y: 0.34, rx: 0.24, ry: 0.18, speed: 0.016, driftDir: 1, phase: 0.8, alpha: 0.14, darkCore: false },
      { x: 0.36, y: 0.44, rx: 0.28, ry: 0.20, speed: 0.012, driftDir: -1, phase: 2.3, alpha: 0.13, darkCore: false },
      { x: 0.72, y: 0.36, rx: 0.25, ry: 0.19, speed: 0.015, driftDir: 1, phase: 4.1, alpha: 0.14, darkCore: false },
      { x: 0.96, y: 0.48, rx: 0.22, ry: 0.17, speed: 0.018, driftDir: -1, phase: 5.2, alpha: 0.12, darkCore: false },
      { x: 0.18, y: 0.80, rx: 0.28, ry: 0.18, speed: 0.014, driftDir: 1, phase: 1.1, alpha: 0.12, darkCore: false },
      { x: 0.48, y: 0.88, rx: 0.32, ry: 0.20, speed: 0.010, driftDir: -1, phase: 2.7, alpha: 0.13, darkCore: false },
      { x: 0.78, y: 0.82, rx: 0.30, ry: 0.18, speed: 0.013, driftDir: 1, phase: 4.6, alpha: 0.12, darkCore: false },
      { x: 0.32, y: 0.94, rx: 0.26, ry: 0.16, speed: 0.017, driftDir: 1, phase: 3.5, alpha: 0.14, darkCore: false },
      { x: 0.66, y: 0.95, rx: 0.28, ry: 0.16, speed: 0.015, driftDir: -1, phase: 0.2, alpha: 0.13, darkCore: false },
    ];

    // 2. Continuous flowing & dissipating smoke puffs around the bottom-left dock
    const dockPuffs: DockSmokePuff[] = [];

    const spawnDockPuff = (seedProgress = 0): DockSmokePuff => {
      const isPhone = w < 640;
      const dockSpan = isPhone ? 0.72 : 0.30;
      const scale = isPhone ? 0.74 : 1;
      const life = 4.4 + Math.random() * 3.6;
      return {
        x: w * (0.02 + Math.random() * dockSpan) + seedProgress * 24,
        y: h * (0.44 + Math.random() * 0.36) - seedProgress * 10,
        vx: (5.2 + Math.random() * 5.8) * scale,
        vy: (-2.0 - Math.random() * 2.6) * scale,
        radius: (13 + Math.random() * 12) * scale,
        maxRadius: (42 + Math.random() * 32) * scale,
        age: seedProgress * life,
        life,
        peakAlpha: 0.14 + Math.random() * 0.09,
        isDarkSmoke: Math.random() < 0.34,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || Math.floor(window.innerHeight * 0.34);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (dockPuffs.length === 0) {
        for (let i = 0; i < 12; i++) {
          dockPuffs.push(spawnDockPuff(i / 12));
        }
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const smoothstep = (x: number) => {
      const c = Math.max(0, Math.min(1, x));
      return c * c * (3 - 2 * c);
    };

    const dayRgb: [number, number, number] = [255, 118, 28];
    const daySoftRgb: [number, number, number] = [185, 68, 12];
    const nightRgb: [number, number, number] = [201, 211, 223];
    const nightSoftRgb: [number, number, number] = [143, 160, 181];
    const violetRgb: [number, number, number] = [184, 92, 255];

    let lastRenderMs = 0;
    let lastSimMs = performance.now();

    const computeMoonWeight = (cx: number) => {
      const { sunVisible: sVis, sunXPercent: sX, moonVisible: mVis, moonXPercent: mX } =
        skyRef.current;
      if (sVis && mVis) {
        const xNorm = cx / Math.max(1, w);
        const dSun = Math.abs(xNorm - sX / 100);
        const dMoon = Math.abs(xNorm - mX / 100);
        return smoothstep(dSun / (dSun + dMoon + 0.0001));
      }
      return !sVis && mVis ? 1 : 0;
    };

    const renderFrame = (ms: number) => {
      const dt = Math.min(0.08, Math.max(0.001, (ms - lastSimMs) * 0.001));
      lastSimMs = ms;
      const t = ms * 0.001;

      ctx.clearRect(0, 0, w, h);

      // A. Wide valley mist
      for (let i = 0; i < wisps.length; i++) {
        const m = wisps[i];
        const span = 1.56;
        const raw = ((m.x + t * m.speed * m.driftDir) % span + span) % span;
        const cx = (raw - 0.28) * w;
        const cy = m.y * h + Math.sin(t * 0.42 + m.phase) * (h * 0.04);
        const rx = m.rx * w * (0.94 + 0.06 * Math.sin(t * 0.3 + m.phase));
        const ry = m.ry * h;

        const moonWeight = computeMoonWeight(cx);
        const baseR = lerp(dayRgb[0], nightRgb[0], moonWeight);
        const baseG = lerp(dayRgb[1], nightRgb[1], moonWeight);
        const baseB = lerp(dayRgb[2], nightRgb[2], moonWeight);
        const softR = lerp(daySoftRgb[0], nightSoftRgb[0], moonWeight);
        const softG = lerp(daySoftRgb[1], nightSoftRgb[1], moonWeight);
        const softB = lerp(daySoftRgb[2], nightSoftRgb[2], moonWeight);

        const violetMix = Math.max(0, Math.min(1, (m.y - 0.72) / 0.26)) * 0.55;
        const r = Math.round(lerp(baseR, violetRgb[0], violetMix));
        const g = Math.round(lerp(baseG, violetRgb[1], violetMix));
        const b = Math.round(lerp(baseB, violetRgb[2], violetMix));
        const mr = Math.round(lerp(softR, violetRgb[0], violetMix * 0.75));
        const mg = Math.round(lerp(softG, violetRgb[1], violetMix * 0.75));
        const mb = Math.round(lerp(softB, violetRgb[2], violetMix * 0.75));

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);

        const grad = ctx.createRadialGradient(0, 0, rx * 0.04, 0, 0, rx);
        if (m.darkCore) {
          grad.addColorStop(0, `rgba(8, 8, 10, ${m.alpha.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(${mr}, ${mg}, ${mb}, ${(m.alpha * 0.22).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(8, 8, 8, 0)');
        } else {
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${m.alpha.toFixed(3)})`);
          grad.addColorStop(0.48, `rgba(${mr}, ${mg}, ${mb}, ${(m.alpha * 0.44).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(8, 8, 8, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // B. Flowing & dissipating smoke puffs around the bottom-left dock
      for (let i = 0; i < dockPuffs.length; i++) {
        const p = dockPuffs[i];
        if (!prefersReducedMotion) {
          p.age += dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt + Math.sin(t * 1.2 + i) * 0.14;

          if (p.age >= p.life || p.x > w * 0.85) {
            dockPuffs[i] = spawnDockPuff(0);
            continue;
          }
        }

        const progress = p.age / p.life;
        const alpha = Math.sin(progress * Math.PI) * p.peakAlpha;
        if (alpha <= 0.003) continue;

        const moonWeight = computeMoonWeight(p.x);
        const pr = Math.round(lerp(dayRgb[0], nightRgb[0], moonWeight));
        const pg = Math.round(lerp(dayRgb[1], nightRgb[1], moonWeight));
        const pb = Math.round(lerp(dayRgb[2], nightRgb[2], moonWeight));
        const sr = Math.round(lerp(daySoftRgb[0], nightSoftRgb[0], moonWeight));
        const sg = Math.round(lerp(daySoftRgb[1], nightSoftRgb[1], moonWeight));
        const sb = Math.round(lerp(daySoftRgb[2], nightSoftRgb[2], moonWeight));

        const rad = p.radius + (p.maxRadius - p.radius) * progress;
        const grad = ctx.createRadialGradient(p.x, p.y, rad * 0.06, p.x, p.y, rad);

        if (p.isDarkSmoke) {
          grad.addColorStop(0, `rgba(10, 10, 12, ${(alpha * 1.45).toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(${sr}, ${sg}, ${sb}, ${(alpha * 0.28).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(8, 8, 8, 0)');
        } else {
          grad.addColorStop(0, `rgba(${pr}, ${pg}, ${pb}, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.48, `rgba(${sr}, ${sg}, ${sb}, ${(alpha * 0.42).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(8, 8, 8, 0)');
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(1.35, 0.62);
        ctx.translate(-p.x, -p.y);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const loop = (ms: number) => {
      if (!isVisible) return;
      // Throttle slow mist redraws to ~30fps (saves 50-75% GPU fill rate on 60/120Hz screens)
      if (ms - lastRenderMs >= 32) {
        lastRenderMs = ms;
        renderFrame(ms);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    if (prefersReducedMotion) {
      renderFrame(performance.now());
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isVisible = visible;
        if (visible && !prefersReducedMotion) {
          lastSimMs = performance.now();
          cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(loop);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block pointer-events-none"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.68) 28%, black 72%, black 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.68) 28%, black 72%, black 100%)',
      }}
    />
  );
}
