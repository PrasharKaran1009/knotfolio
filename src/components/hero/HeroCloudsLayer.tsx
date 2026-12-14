'use client';

import React, { useEffect, useRef } from 'react';

interface CloudPuff {
  x: number;
  y: number;
  rx: number;
  ry: number;
  speed: number;
  alpha: number;
  hue: 'sharp-orange' | 'amber' | 'ember';
}

interface HeroCloudsLayerProps {
  /** True when Sun is visible (day, dawn, dusk) */
  sunVisible?: boolean;
  /** Live Sun horizontal position (0..100%) */
  sunXPercent?: number;
  /** True when Moon is visible (night, dawn, dusk) */
  moonVisible?: boolean;
  /** Live Moon horizontal position (0..100%) */
  moonXPercent?: number;
}

/**
 * Modular Sky Layer: Flowing obsidian clouds drifting smoothly across the sky over
 * the volcanic mountain range.
 * - Day: Sharp Orange / Amber clouds.
 * - Night: Milky Alabaster / Lunar Mist clouds.
 * - Dawn & Dusk (dual sky): Each cloud dynamically morphs between Moonlit Pearl on the
 *   Moon side and Electric Orange as it drifts toward the Sun side.
 * Lightweight 2D canvas (DPR <= 1.5), pauses automatically offscreen via IntersectionObserver,
 * and respects prefers-reduced-motion.
 */
export default function HeroCloudsLayer({
  sunVisible = true,
  sunXPercent = 50,
  moonVisible = false,
  moonXPercent = 50,
}: HeroCloudsLayerProps) {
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

    // Deterministic volumetric cloud banks drifting smoothly & noticeably across upper & mid sky
    const clouds: CloudPuff[] = [
      { x: 0.12, y: 0.52, rx: 0.24, ry: 0.085, speed: 0.018, alpha: 0.23, hue: 'sharp-orange' },
      { x: 0.42, y: 0.44, rx: 0.28, ry: 0.095, speed: 0.014, alpha: 0.19, hue: 'amber' },
      { x: 0.78, y: 0.48, rx: 0.26, ry: 0.09, speed: 0.020, alpha: 0.25, hue: 'sharp-orange' },
      { x: 0.26, y: 0.34, rx: 0.22, ry: 0.07, speed: 0.024, alpha: 0.15, hue: 'ember' },
      { x: 0.64, y: 0.30, rx: 0.25, ry: 0.075, speed: 0.021, alpha: 0.17, hue: 'amber' },
      { x: 0.94, y: 0.56, rx: 0.22, ry: 0.08, speed: 0.016, alpha: 0.22, hue: 'sharp-orange' },
      { x: 0.05, y: 0.60, rx: 0.26, ry: 0.07, speed: 0.022, alpha: 0.21, hue: 'ember' },
      { x: 0.52, y: 0.58, rx: 0.30, ry: 0.075, speed: 0.019, alpha: 0.24, hue: 'sharp-orange' },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || Math.floor(window.innerHeight * 0.68);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const dayRgb: Record<CloudPuff['hue'], [[number, number, number], [number, number, number]]> = {
      'sharp-orange': [[255, 110, 12], [220, 74, 0]],
      amber: [[255, 140, 32], [180, 62, 8]],
      ember: [[205, 68, 0], [95, 28, 4]],
    };

    // Night palette: Milky Alabaster (#E2E6EB), Lunar Mist (#C9D3DF), Atmospheric Haze (#8FA0B5)
    const nightRgb: Record<CloudPuff['hue'], [[number, number, number], [number, number, number]]> = {
      'sharp-orange': [[226, 230, 235], [201, 211, 223]],
      amber: [[201, 211, 223], [143, 160, 181]],
      ember: [[143, 160, 181], [72, 84, 102]],
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const smoothstep = (x: number) => {
      const c = Math.max(0, Math.min(1, x));
      return c * c * (3 - 2 * c);
    };

    const mixRgb = (
      a: [number, number, number],
      b: [number, number, number],
      t: number
    ): string =>
      `${Math.round(lerp(a[0], b[0], t))}, ${Math.round(lerp(a[1], b[1], t))}, ${Math.round(lerp(a[2], b[2], t))}`;

    const renderFrame = (ms: number) => {
      const t = ms * 0.001;
      const { sunVisible: sVis, sunXPercent: sX, moonVisible: mVis, moonXPercent: mX } =
        skyRef.current;
      const dualSky = sVis && mVis;
      const sunNorm = sX / 100;
      const moonNorm = mX / 100;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        // Continuous horizontal wrap across viewport
        const rawX = (c.x + t * c.speed) % 1.44;
        const cx = (rawX - 0.22) * w;
        const cy = c.y * h + Math.sin(t * 0.35 + i * 1.4) * 6;
        const rx = c.rx * w;
        const ry = c.ry * h;

        // 0 = pure Day Orange (Sun side), 1 = pure Night Moonlit Pearl (Moon side)
        let moonWeight = 0;
        if (dualSky) {
          const xNorm = cx / Math.max(1, w);
          const dSun = Math.abs(xNorm - sunNorm);
          const dMoon = Math.abs(xNorm - moonNorm);
          moonWeight = smoothstep(dSun / (dSun + dMoon + 0.0001));
        } else if (!sVis && mVis) {
          moonWeight = 1;
        }

        const effectiveAlpha = c.alpha * lerp(1, 0.72, moonWeight);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);

        const [dInner, dMid] = dayRgb[c.hue];
        const [nInner, nMid] = nightRgb[c.hue];
        const innerRgb = mixRgb(dInner, nInner, moonWeight);
        const midRgb = mixRgb(dMid, nMid, moonWeight);

        const grad = ctx.createRadialGradient(0, rx * 0.12, rx * 0.05, 0, 0, rx);
        grad.addColorStop(0, `rgba(${innerRgb}, ${effectiveAlpha.toFixed(3)})`);
        grad.addColorStop(0.42, `rgba(${midRgb}, ${(effectiveAlpha * 0.48).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(8, 8, 8, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();

        // Crisp illuminated underside ridge morphing cleanly between Solar Orange & Moonlit Pearl
        const rimInner = mixRgb([255, 152, 48], [234, 239, 245], moonWeight);
        const rimMid = mixRgb([255, 106, 0], [201, 211, 223], moonWeight);
        const rimGrad = ctx.createRadialGradient(0, rx * 0.24, rx * 0.02, 0, rx * 0.24, rx * 0.68);
        rimGrad.addColorStop(
          0,
          `rgba(${rimInner}, ${(effectiveAlpha * lerp(0.62, 0.56, moonWeight)).toFixed(3)})`
        );
        rimGrad.addColorStop(0.5, `rgba(${rimMid}, ${(effectiveAlpha * 0.2).toFixed(3)})`);
        rimGrad.addColorStop(1, `rgba(${rimMid}, 0)`);
        ctx.fillStyle = rimGrad;
        ctx.beginPath();
        ctx.arc(0, rx * 0.22, rx * 0.68, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    };

    let lastRenderMs = 0;

    const loop = (ms: number) => {
      if (!isVisible) return;
      if (ms - lastRenderMs >= 32) {
        lastRenderMs = ms;
        renderFrame(ms);
      }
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
    />
  );
}
