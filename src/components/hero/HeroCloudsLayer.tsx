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

/**
 * Modular Sky Layer: Flowing sharp-orange & burnt-amber obsidian clouds drifting
 * smoothly across the sky over the volcanic mountain range.
 * Lightweight 2D canvas (DPR <= 1.5), pauses automatically offscreen via IntersectionObserver,
 * and respects prefers-reduced-motion.
 */
export default function HeroCloudsLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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

    const colorStops = {
      'sharp-orange': ['rgba(255, 110, 12, ', 'rgba(220, 74, 0, '],
      amber: ['rgba(255, 140, 32, ', 'rgba(180, 62, 8, '],
      ember: ['rgba(205, 68, 0, ', 'rgba(95, 28, 4, '],
    };

    const renderFrame = (ms: number) => {
      const t = ms * 0.001;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        // Continuous horizontal wrap across viewport
        const rawX = (c.x + t * c.speed) % 1.44;
        const cx = (rawX - 0.22) * w;
        const cy = c.y * h + Math.sin(t * 0.35 + i * 1.4) * 6;
        const rx = c.rx * w;
        const ry = c.ry * h;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);

        const [inner, mid] = colorStops[c.hue];
        const grad = ctx.createRadialGradient(0, rx * 0.12, rx * 0.05, 0, 0, rx);
        grad.addColorStop(0, `${inner}${c.alpha.toFixed(3)})`);
        grad.addColorStop(0.42, `${mid}${(c.alpha * 0.48).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(8, 8, 8, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();

        // Crisp illuminated underside ridge on each cloud bank
        const rimGrad = ctx.createRadialGradient(0, rx * 0.24, rx * 0.02, 0, rx * 0.24, rx * 0.68);
        rimGrad.addColorStop(0, `rgba(255, 152, 48, ${(c.alpha * 0.62).toFixed(3)})`);
        rimGrad.addColorStop(0.5, `rgba(255, 106, 0, ${(c.alpha * 0.2).toFixed(3)})`);
        rimGrad.addColorStop(1, 'rgba(255, 106, 0, 0)');
        ctx.fillStyle = rimGrad;
        ctx.beginPath();
        ctx.arc(0, rx * 0.22, rx * 0.68, 0, Math.PI * 2);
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
    />
  );
}
