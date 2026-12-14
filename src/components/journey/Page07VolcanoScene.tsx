'use client';

import React, { useEffect, useRef } from 'react';

interface Page07VolcanoSceneProps {
  /** Section 07 Red accent hex (#FF3030) */
  color: string;
}

interface AshEmber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
  isEmber: boolean;
}

interface SmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  life: number;
  maxLife: number;
}

/**
 * Page 07 — Volcanic World (Root · Contact · Red #FF3030):
 * - Dramatic yet understated dark volcanic destination: distant erupting supervolcano,
 *   two tall ruined civilization towers standing on opposite flanks, dark rocky ground
 *   along the bottom where the diver physically lands & stands, glowing magma fissures,
 *   and slow-rising smoke + red/ivory ash embers on canvas.
 * - Strictly BEHIND content cards (z-[1..3]), ~30fps, DPR <= 1.5, offscreen-paused.
 */
export default function Page07VolcanoScene({ color }: Page07VolcanoSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = false;
    let w = 0;
    let h = 0;
    let lastRenderMs = 0;
    let lastSimMs = performance.now();

    const embers: AshEmber[] = [];
    const smokes: SmokePuff[] = [];

    const spawnSmoke = (scatter = false): SmokePuff => {
      const ventX = w * 0.74;
      const ventY = h * 0.64;
      const maxLife = 6 + Math.random() * 5;
      const life = scatter ? Math.random() * maxLife : 0;
      return {
        x: ventX + (Math.random() - 0.5) * 32 + life * 4,
        y: ventY - life * 24,
        vx: 3 + (Math.random() - 0.5) * 6,
        vy: -(14 + Math.random() * 14),
        r: 22 + Math.random() * 34 + life * 6,
        alpha: 0.08 + Math.random() * 0.08,
        life,
        maxLife,
      };
    };

    const init = () => {
      embers.length = 0;
      smokes.length = 0;

      const emberCount = w < 640 ? 22 : 42;
      for (let i = 0; i < emberCount; i++) {
        embers.push({
          x: Math.random() * w,
          y: h * (0.2 + Math.random() * 0.8),
          vx: (Math.random() - 0.35) * 14,
          vy: -(12 + Math.random() * 24),
          r: 0.9 + Math.random() * 1.9,
          alpha: 0.22 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          isEmber: Math.random() < 0.62,
        });
      }

      const smokeCount = w < 640 ? 7 : 12;
      for (let i = 0; i < smokeCount; i++) {
        smokes.push(spawnSmoke(true));
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (embers.length === 0) init();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const renderFrame = (ms: number) => {
      const dt = Math.min(0.08, Math.max(0.001, (ms - lastSimMs) * 0.001));
      lastSimMs = ms;
      const t = ms * 0.001;

      ctx.clearRect(0, 0, w, h);

      // 1. Slow rising volcanic smoke plume from the distant crater
      for (let i = 0; i < smokes.length; i++) {
        const p = smokes[i];
        if (!prefersReducedMotion) {
          p.life += dt;
          p.x += (p.vx + Math.sin(t * 0.6 + i) * 4) * dt;
          p.y += p.vy * dt;
          p.r += 4.5 * dt;
          if (p.life >= p.maxLife) {
            smokes[i] = spawnSmoke(false);
            continue;
          }
        }
        const frac = p.life / p.maxLife;
        const fade = Math.sin(frac * Math.PI);
        const alpha = p.alpha * fade;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(255, 48, 48, ${(alpha * 0.45).toFixed(3)})`);
        g.addColorStop(0.55, `rgba(28, 22, 22, ${(alpha * 1.1).toFixed(3)})`);
        g.addColorStop(1, 'rgba(8, 8, 8, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Floating volcanic ash & glowing red embers
      for (const e of embers) {
        if (!prefersReducedMotion) {
          e.x += (e.vx + Math.sin(t * 1.6 + e.phase) * 8) * dt;
          e.y += e.vy * dt;
          if (e.y < -10) {
            e.y = h + 10;
            e.x = Math.random() * w;
          }
          if (e.x < -10) e.x = w + 10;
          if (e.x > w + 10) e.x = -10;
        }
        const flicker = 0.6 + 0.4 * Math.sin(t * 3.5 + e.phase);
        const a = e.alpha * flicker;
        ctx.fillStyle = e.isEmber
          ? `rgba(255, 48, 48, ${a.toFixed(3)})`
          : `rgba(243, 232, 213, ${(a * 0.45).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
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
          lastSimMs = performance.now();
          if (prefersReducedMotion) {
            renderFrame(lastSimMs);
          } else {
            cancelAnimationFrame(rafId);
            rafId = window.requestAnimationFrame(loop);
          }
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
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Volcanic smoke & floating ash/embers */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full block z-[2]"
      />

      {/* Volcanic Horizon, Supervolcano Silhouette, Two Ruined Monolith Towers & Rocky Landing Ground */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[46vh] min-h-[260px] z-[1]"
      >
        <defs>
          <radialGradient id="crater-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F3E8D5" stopOpacity="0.45" />
            <stop offset="32%" stopColor={color} stopOpacity="0.48" />
            <stop offset="72%" stopColor={color} stopOpacity="0.12" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="volcano-body" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#171212" />
            <stop offset="100%" stopColor="#090808" />
          </linearGradient>
        </defs>

        {/* Crater atmospheric red glow behind the peak */}
        <ellipse cx="1065" cy="148" rx="195" ry="96" fill="url(#crater-glow)" />

        {/* Distant Supervolcano Silhouette (right-background so cards stay clean) */}
        <path
          d="M720 390 L988 158 L1035 148 L1095 148 L1140 158 L1420 390 Z"
          fill="url(#volcano-body)"
          stroke={color}
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
        {/* Glowing lava rivulets down volcano slope */}
        <path
          d="M1054 152 Q1042 215 1018 265 Q1004 300 980 345"
          stroke={color}
          strokeOpacity="0.52"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M1078 154 Q1098 205 1126 258 Q1142 290 1168 332"
          stroke={color}
          strokeOpacity="0.34"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* LEFT RUINED CIVILIZATION TOWER */}
        <g opacity="0.82">
          <path
            d="M168 370 L176 172 L192 162 L212 178 L216 168 L228 182 L236 370 Z"
            fill="#121011"
            stroke={color}
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          {/* Faint glowing vertical architectural slit */}
          <line x1="198" y1="198" x2="198" y2="278" stroke={color} strokeOpacity="0.45" strokeWidth="1.6" />
          <line x1="186" y1="224" x2="210" y2="224" stroke="#F3E8D5" strokeOpacity="0.16" strokeWidth="1" />
        </g>

        {/* RIGHT RUINED CIVILIZATION TOWER */}
        <g opacity="0.82">
          <path
            d="M1238 375 L1246 186 L1264 176 L1278 192 L1292 170 L1304 188 L1312 375 Z"
            fill="#121011"
            stroke={color}
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          <line x1="1276" y1="208" x2="1276" y2="288" stroke={color} strokeOpacity="0.42" strokeWidth="1.6" />
          <line x1="1262" y1="242" x2="1290" y2="242" stroke="#F3E8D5" strokeOpacity="0.16" strokeWidth="1" />
        </g>

        {/* FOREGROUND ROCKY PLANETARY GROUND (where the diver lands & stands) */}
        <path
          d="M0 368 Q180 348 360 362 Q580 374 780 358 Q1040 346 1260 362 L1440 356 L1440 420 L0 420 Z"
          fill="#0B0A0B"
          stroke={color}
          strokeOpacity="0.25"
          strokeWidth="1.2"
        />

        {/* Subtle glowing magma ground fissures */}
        <path
          d="M270 388 L322 378 L368 386 L418 379"
          stroke={color}
          strokeOpacity="0.4"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M845 384 L912 374 L964 385"
          stroke={color}
          strokeOpacity="0.38"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
