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
  y: number; // 0 = upper ridge edge, 1 = bottom violet transition edge
  rx: number;
  ry: number;
  speed: number;
  driftDir: 1 | -1;
  phase: number;
  alpha: number;
  darkCore: boolean;
}

/**
 * Modular Lower-Mountain Mist & Smoke Layer (z-[25], strictly below HeroIntroReveal z-40):
 * - Curls organically across the lower volcanic mountain ridges and dark shoreline.
 * - Combines dark obsidian smoke puffs with translucent atmospheric mist so it blends
 *   into the mountains without looking artificial.
 * - Dynamically shifts upper tint between Day (warm orange) and Night (Moonlit Pearl/Lunar Mist),
 *   while lower wisps smoothly absorb the Section 01 Violet (#B85CFF) glow at the bottom edge.
 * - Lightweight 2D canvas (DPR <= 1.5), auto-pauses offscreen via IntersectionObserver,
 *   and respects prefers-reduced-motion.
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

    // Layered valley mist & dark smoky tendrils:
    // Upper band (y 0.24..0.55) hugs mountain flanks; lower band (y 0.62..0.96) merges into bottom violet
    const wisps: MistWisp[] = [
      // Dark obsidian smoke billows for real depth against mountain slopes
      { x: 0.14, y: 0.42, rx: 0.26, ry: 0.24, speed: 0.011, driftDir: 1, phase: 0.4, alpha: 0.34, darkCore: true },
      { x: 0.54, y: 0.52, rx: 0.30, ry: 0.26, speed: 0.009, driftDir: -1, phase: 1.9, alpha: 0.32, darkCore: true },
      { x: 0.86, y: 0.46, rx: 0.28, ry: 0.24, speed: 0.013, driftDir: 1, phase: 3.1, alpha: 0.30, darkCore: true },

      // Mid-ridge luminous atmospheric mist (takes Day Orange or Night Moonlit Pearl)
      { x: 0.08, y: 0.34, rx: 0.24, ry: 0.18, speed: 0.016, driftDir: 1, phase: 0.8, alpha: 0.14, darkCore: false },
      { x: 0.36, y: 0.44, rx: 0.28, ry: 0.20, speed: 0.012, driftDir: -1, phase: 2.3, alpha: 0.13, darkCore: false },
      { x: 0.72, y: 0.36, rx: 0.25, ry: 0.19, speed: 0.015, driftDir: 1, phase: 4.1, alpha: 0.14, darkCore: false },
      { x: 0.96, y: 0.48, rx: 0.22, ry: 0.17, speed: 0.018, driftDir: -1, phase: 5.2, alpha: 0.12, darkCore: false },

      // Lower-edge subtle mist (only kisses Section 01 Violet #B85CFF near the very bottom)
      { x: 0.18, y: 0.80, rx: 0.28, ry: 0.18, speed: 0.014, driftDir: 1, phase: 1.1, alpha: 0.12, darkCore: false },
      { x: 0.48, y: 0.88, rx: 0.32, ry: 0.20, speed: 0.010, driftDir: -1, phase: 2.7, alpha: 0.13, darkCore: false },
      { x: 0.78, y: 0.82, rx: 0.30, ry: 0.18, speed: 0.013, driftDir: 1, phase: 4.6, alpha: 0.12, darkCore: false },
      { x: 0.32, y: 0.94, rx: 0.26, ry: 0.16, speed: 0.017, driftDir: 1, phase: 3.5, alpha: 0.14, darkCore: false },
      { x: 0.66, y: 0.95, rx: 0.28, ry: 0.16, speed: 0.015, driftDir: -1, phase: 0.2, alpha: 0.13, darkCore: false },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || Math.floor(window.innerHeight * 0.34);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const smoothstep = (x: number) => {
      const c = Math.max(0, Math.min(1, x));
      return c * c * (3 - 2 * c);
    };

    const renderFrame = (ms: number) => {
      const t = ms * 0.001;
      const { sunVisible: sVis, sunXPercent: sX, moonVisible: mVis, moonXPercent: mX } =
        skyRef.current;
      const dualSky = sVis && mVis;
      const sunNorm = sX / 100;
      const moonNorm = mX / 100;
      ctx.clearRect(0, 0, w, h);

      // Day Orange vs Night Moonlit Pearl vs subtle bottom Violet (#B85CFF)
      const dayRgb: [number, number, number] = [255, 118, 28];
      const daySoftRgb: [number, number, number] = [185, 68, 12];
      const nightRgb: [number, number, number] = [201, 211, 223];
      const nightSoftRgb: [number, number, number] = [143, 160, 181];
      const violetRgb: [number, number, number] = [184, 92, 255];

      for (let i = 0; i < wisps.length; i++) {
        const m = wisps[i];
        // Wrap smoothly past edges so mist never pops in/out
        const span = 1.56;
        const raw = ((m.x + t * m.speed * m.driftDir) % span + span) % span;
        const cx = (raw - 0.28) * w;
        const bob = Math.sin(t * 0.42 + m.phase) * (h * 0.04);
        const cy = m.y * h + bob;

        const rx = m.rx * w * (0.94 + 0.06 * Math.sin(t * 0.3 + m.phase));
        const ry = m.ry * h;

        // Spatial Moon/Sun blend during Dawn & Dusk
        let moonWeight = 0;
        if (dualSky) {
          const xNorm = cx / Math.max(1, w);
          const dSun = Math.abs(xNorm - sunNorm);
          const dMoon = Math.abs(xNorm - moonNorm);
          moonWeight = smoothstep(dSun / (dSun + dMoon + 0.0001));
        } else if (!sVis && mVis) {
          moonWeight = 1;
        }

        const baseR = lerp(dayRgb[0], nightRgb[0], moonWeight);
        const baseG = lerp(dayRgb[1], nightRgb[1], moonWeight);
        const baseB = lerp(dayRgb[2], nightRgb[2], moonWeight);

        const softR = lerp(daySoftRgb[0], nightSoftRgb[0], moonWeight);
        const softG = lerp(daySoftRgb[1], nightSoftRgb[1], moonWeight);
        const softB = lerp(daySoftRgb[2], nightSoftRgb[2], moonWeight);

        // Subtle violet kiss only at the very bottom edge (y > 0.72, capped at 0.55 blend)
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
          // Dark smoky obsidian body with subtle tinted rim
          grad.addColorStop(0, `rgba(8, 8, 10, ${m.alpha.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(${mr}, ${mg}, ${mb}, ${(m.alpha * 0.22).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(8, 8, 8, 0)');
        } else {
          // Soft translucent mountain mist that shifts into violet near the bottom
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
    };

    const loop = (ms: number) => {
      if (!isVisible) return;
      renderFrame(ms);
      rafId = window.requestAnimationFrame(loop);
    };

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isVisible = visible;
        if (visible && !prefersReducedMotion) {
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
        maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 32%, black 75%, black 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 32%, black 75%, black 100%)',
      }}
    />
  );
}
