'use client';

import React, { useEffect, useRef } from 'react';

export interface WaterRipplesLayerProps {
  /** Active section 10% accent hex */
  color?: string;
  /** Overall ripple intensity (0..1) */
  intensity?: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

function hexToRgbString(hex: string): string {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  if (Number.isNaN(n)) return '184, 92, 255';
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

/**
 * Reusable Lightweight Underwater Ripple Canvas (z-[2], strictly behind content cards z-10).
 * - Emits subtle ambient water-current rings and gentle cursor-wake ripples when moving across the section.
 * - Throttled to ~30fps, DPR <= 1.5, auto-paused offscreen via IntersectionObserver, reduced-motion safe.
 */
export default function WaterRipplesLayer({
  color = '#B85CFF',
  intensity = 0.85,
}: WaterRipplesLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const rgb = hexToRgbString(color);
    let rafId = 0;
    let isVisible = false;
    let w = 0;
    let h = 0;
    let lastRenderMs = 0;
    let lastAmbientMs = 0;
    let lastMouseMs = 0;

    const ripples: Ripple[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const spawnRipple = (x: number, y: number, maxR: number, alpha: number) => {
      ripples.push({ x, y, r: 6, maxR, alpha: alpha * intensity });
      if (ripples.length > 14) ripples.shift();
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isVisible) return;
      const now = performance.now();
      if (now - lastMouseMs < 140) return;
      const rect = canvas.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;
      lastMouseMs = now;
      spawnRipple(e.clientX - rect.left, e.clientY - rect.top, 52 + Math.random() * 34, 0.28);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const renderFrame = (ms: number) => {
      ctx.clearRect(0, 0, w, h);

      // Periodic gentle ambient underwater pressure ripples
      if (ms - lastAmbientMs > 2200 && w > 0 && h > 0) {
        lastAmbientMs = ms;
        spawnRipple(
          w * (0.12 + Math.random() * 0.76),
          h * (0.14 + Math.random() * 0.72),
          64 + Math.random() * 54,
          0.22
        );
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 1.65;
        rp.alpha *= 0.955;

        if (rp.r >= rp.maxR || rp.alpha <= 0.008) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(${rgb}, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();

        if (rp.r > 20) {
          ctx.strokeStyle = `rgba(243, 232, 213, ${(rp.alpha * 0.42).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.ellipse(rp.x, rp.y, rp.r * 0.58, rp.r * 0.2, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    const loop = (ms: number) => {
      if (!isVisible) return;
      if (ms - lastRenderMs >= 32) {
        lastRenderMs = ms;
        renderFrame(ms);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          lastAmbientMs = performance.now() - 1800;
          cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(loop);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [color, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full block z-[2]"
    />
  );
}
