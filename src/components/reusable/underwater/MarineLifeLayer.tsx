'use client';

import React, { useEffect, useRef } from 'react';

export type MarineSpecies =
  | 'minnow'
  | 'koi'
  | 'ray'
  | 'jelly'
  | 'abyssal'
  | 'squid'
  | 'octopus'
  | 'angler';

export interface MarineLifeLayerProps {
  /** Which species silhouettes to spawn */
  species?: MarineSpecies[];
  /** Active section 10% accent hex (fish outlines & micro-bubbles take this tint) */
  accentColor?: string;
  /** Number of creatures to spawn (kept lean for 60fps mobile) */
  count?: number;
  /** Size multiplier range [min, max] */
  sizeRange?: [number, number];
  /** Opacity range [min, max] */
  opacityRange?: [number, number];
  /** Horizontal swim speed multiplier */
  speed?: number;
  /** Subtle downward pull (0 on Page 01/02, > 0 on Page 03/04 near wormhole) */
  downwardDrift?: number;
  /** When true, creatures & particles subtly curve inward toward the bottom-center beacon */
  pullToBottomCenter?: boolean;
  /** Number of subtle rising/floating underwater micro-bubbles */
  bubbleCount?: number;
}

interface Creature {
  kind: MarineSpecies;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  phase: number;
  wagSpeed: number;
  dir: 1 | -1;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  phase: number;
  alpha: number;
}

function hexToRgbString(hex: string): string {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  if (Number.isNaN(n)) return '184, 92, 255';
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

/**
 * Reusable Parameterized 5-Species Minimalist Marine Life & Underwater Bubble Canvas.
 * - Renders sleek accent-tinted fish outlines (`minnow`, `koi`, `ray`, `jelly`, `abyssal`)
 *   strictly BEHIND content cards (z-[2]).
 * - Capped at ~30fps and DPR <= 1.5, auto-paused offscreen via IntersectionObserver,
 *   and respects prefers-reduced-motion.
 */
export default function MarineLifeLayer({
  species = ['minnow', 'koi'],
  accentColor = '#B85CFF',
  count = 10,
  sizeRange = [10, 22],
  opacityRange = [0.24, 0.52],
  speed = 1,
  downwardDrift = 0,
  pullToBottomCenter = false,
  bubbleCount = 16,
}: MarineLifeLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const speciesKey = species.join(',');
  const [minSize, maxSize] = sizeRange;
  const [minOp, maxOp] = opacityRange;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rgb = hexToRgbString(accentColor);
    const activeSpecies = speciesKey.split(',') as MarineSpecies[];

    let rafId = 0;
    let isVisible = true;
    let w = 0;
    let h = 0;

    const creatures: Creature[] = [];
    const bubbles: Bubble[] = [];

    // Deterministic seeded PRNG so fish scatter naturally with zero layout jitter
    let seed = 0x2f6e2b1;
    const rand = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const initEntities = () => {
      creatures.length = 0;
      bubbles.length = 0;
      const isPhone = w < 640;
      const effectiveCount = isPhone ? Math.max(5, Math.round(count * 0.65)) : count;

      for (let i = 0; i < effectiveCount; i++) {
        const kind = activeSpecies[i % activeSpecies.length];
        const dir: 1 | -1 = rand() > 0.48 ? 1 : -1;
        const size = minSize + rand() * (maxSize - minSize);
        const baseSpeed =
          kind === 'minnow' ? 24 : kind === 'koi' ? 16 : kind === 'ray' ? 13 : kind === 'jelly' ? 6 : 10;

        creatures.push({
          kind,
          x: rand() * w,
          y: h * (0.08 + rand() * 0.80),
          vx: dir * (baseSpeed + rand() * 14) * speed,
          vy: downwardDrift * 10 + (rand() - 0.5) * 4,
          size,
          opacity: minOp + rand() * (maxOp - minOp),
          phase: rand() * Math.PI * 2,
          wagSpeed: kind === 'minnow' ? 5.2 : kind === 'koi' ? 3.4 : 2.1,
          dir,
        });
      }

      const effectiveBubbles = isPhone ? Math.round(bubbleCount * 0.6) : bubbleCount;
      for (let i = 0; i < effectiveBubbles; i++) {
        bubbles.push({
          x: rand() * w,
          y: rand() * h,
          r: 1.2 + rand() * 2.4,
          vy: downwardDrift > 0 ? downwardDrift * 14 : -(10 + rand() * 16),
          phase: rand() * Math.PI * 2,
          alpha: 0.14 + rand() * 0.24,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (creatures.length === 0) initEntities();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const drawCreature = (c: Creature, t: number) => {
      const wag = Math.sin(t * c.wagSpeed + c.phase);
      const wag2 = Math.cos(t * c.wagSpeed * 0.7 + c.phase);
      const s = c.size;
      const op = c.opacity * 0.88; // keep subtle behind cards

      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.scale(c.dir, 1);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const bodyStroke = `rgba(${rgb}, ${(op * 0.78).toFixed(3)})`;
      const softDetail = `rgba(243, 232, 213, ${(op * 0.45).toFixed(3)})`;

      if (c.kind === 'minnow' || c.kind === 'koi') {
        const bodyLen = c.kind === 'koi' ? s * 1.65 : s * 1.15;
        const bodyH = c.kind === 'koi' ? s * 0.36 : s * 0.25;
        const tailWag = wag * (s * 0.26);

        // Shaded translucent fish body gradient (dark obsidian belly -> glowing dorsal accent)
        const bodyGrad = ctx.createLinearGradient(0, -bodyH, 0, bodyH);
        bodyGrad.addColorStop(0, `rgba(${rgb}, ${(op * 0.42).toFixed(3)})`);
        bodyGrad.addColorStop(0.45, `rgba(${rgb}, ${(op * 0.18).toFixed(3)})`);
        bodyGrad.addColorStop(1, 'rgba(8, 8, 8, 0.35)');

        // Flowing translucent forked tail fin
        ctx.fillStyle = `rgba(${rgb}, ${(op * 0.22).toFixed(3)})`;
        ctx.strokeStyle = `rgba(${rgb}, ${(op * 0.45).toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-bodyLen * 0.42, tailWag * 0.22);
        ctx.quadraticCurveTo(-bodyLen * 0.68, -bodyH * 1.1 + tailWag, -bodyLen * 0.94, -bodyH * 0.95 + tailWag * 1.2);
        ctx.quadraticCurveTo(-bodyLen * 0.66, tailWag * 0.55, -bodyLen * 0.92, bodyH * 0.95 + tailWag * 1.2);
        ctx.quadraticCurveTo(-bodyLen * 0.66, bodyH * 1.05 + tailWag, -bodyLen * 0.42, tailWag * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Dorsal fin ridge
        ctx.beginPath();
        ctx.moveTo(bodyLen * 0.14, -bodyH * 0.72);
        ctx.quadraticCurveTo(-bodyLen * 0.08, -bodyH * 1.55, -bodyLen * 0.26, -bodyH * 0.52);
        ctx.closePath();
        ctx.fill();

        // Sculpted fish body silhouette
        ctx.fillStyle = bodyGrad;
        ctx.strokeStyle = bodyStroke;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bodyLen * 0.58, 0);
        ctx.bezierCurveTo(bodyLen * 0.36, -bodyH * 1.15, -bodyLen * 0.12, -bodyH * 0.95, -bodyLen * 0.46, tailWag * 0.22);
        ctx.bezierCurveTo(-bodyLen * 0.12, bodyH * 0.95, bodyLen * 0.36, bodyH * 1.15, bodyLen * 0.58, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Swept pectoral fin
        ctx.fillStyle = `rgba(${rgb}, ${(op * 0.26).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(bodyLen * 0.18, bodyH * 0.26);
        ctx.quadraticCurveTo(bodyLen * 0.02, bodyH * 1.38 + wag2 * 2, -bodyLen * 0.22, bodyH * 0.85);
        ctx.quadraticCurveTo(-bodyLen * 0.04, bodyH * 0.45, bodyLen * 0.18, bodyH * 0.26);
        ctx.closePath();
        ctx.fill();

        // Gill arc + subtle lateral shimmer + tiny eye glint
        ctx.strokeStyle = softDetail;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.arc(bodyLen * 0.3, 0, bodyH * 0.48, Math.PI * 0.65, Math.PI * 1.35);
        ctx.stroke();

        ctx.fillStyle = `rgba(243, 232, 213, ${(op * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(bodyLen * 0.42, -bodyH * 0.16, Math.max(1, s * 0.055), 0, Math.PI * 2);
        ctx.fill();
      } else if (c.kind === 'ray') {
        // Shaded manta ray glider with wing-tip undulation & gill marks
        const wing = wag * s * 0.26;
        const rayGrad = ctx.createRadialGradient(s * 0.1, 0, s * 0.05, 0, 0, s * 0.95);
        rayGrad.addColorStop(0, `rgba(${rgb}, ${(op * 0.38).toFixed(3)})`);
        rayGrad.addColorStop(0.65, `rgba(${rgb}, ${(op * 0.14).toFixed(3)})`);
        rayGrad.addColorStop(1, 'rgba(8, 8, 8, 0.2)');

        ctx.fillStyle = rayGrad;
        ctx.strokeStyle = bodyStroke;
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(s * 0.72, 0);
        ctx.bezierCurveTo(s * 0.45, -s * 0.28, s * 0.2, -s * 1.08 + wing, -s * 0.12, -s * 0.92 + wing);
        ctx.bezierCurveTo(-s * 0.22, -s * 0.42, -s * 0.42, -s * 0.18, -s * 0.56, 0);
        ctx.bezierCurveTo(-s * 0.42, s * 0.18, -s * 0.22, s * 0.42, -s * 0.12, s * 0.92 - wing);
        ctx.bezierCurveTo(s * 0.2, s * 1.08 - wing, s * 0.45, s * 0.28, s * 0.72, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Whip tail
        ctx.strokeStyle = `rgba(${rgb}, ${(op * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(-s * 0.55, 0);
        ctx.bezierCurveTo(-s * 0.95, wing * 0.5, -s * 1.25, -wing * 0.45, -s * 1.65, wing * 0.25);
        ctx.stroke();

        // Dorsal spine highlight
        ctx.strokeStyle = softDetail;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(s * 0.48, 0);
        ctx.lineTo(-s * 0.42, 0);
        ctx.stroke();
      } else if (c.kind === 'jelly') {
        // Translucent layered bioluminescent jellyfish bell + frilled oral arms
        const pulse = 1 + wag * 0.12;
        const bellR = s * 0.52 * pulse;
        const bellGrad = ctx.createRadialGradient(0, -bellR * 0.35, bellR * 0.08, 0, -bellR * 0.1, bellR);
        bellGrad.addColorStop(0, `rgba(243, 232, 213, ${(op * 0.55).toFixed(3)})`);
        bellGrad.addColorStop(0.42, `rgba(${rgb}, ${(op * 0.36).toFixed(3)})`);
        bellGrad.addColorStop(1, `rgba(${rgb}, ${(op * 0.06).toFixed(3)})`);

        // Outer bell dome
        ctx.fillStyle = bellGrad;
        ctx.strokeStyle = bodyStroke;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, bellR, Math.PI, 0);
        ctx.quadraticCurveTo(bellR * 0.5, bellR * 0.14, 0, bellR * 0.06);
        ctx.quadraticCurveTo(-bellR * 0.5, bellR * 0.14, -bellR, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Inner glowing organ dome
        ctx.fillStyle = `rgba(${rgb}, ${(op * 0.32).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(0, -bellR * 0.1, bellR * 0.48, Math.PI, 0);
        ctx.closePath();
        ctx.fill();

        // 5 sinuous trailing tentacles + center frilled oral ribbon
        for (let k = -2; k <= 2; k++) {
          const isCenter = k === 0;
          ctx.strokeStyle = isCenter ? softDetail : `rgba(${rgb}, ${(op * 0.55).toFixed(3)})`;
          ctx.lineWidth = isCenter ? 1.5 : 0.85;
          ctx.beginPath();
          ctx.moveTo(k * bellR * 0.32, bellR * 0.04);
          ctx.bezierCurveTo(
            k * bellR * 0.34 + wag * 5,
            s * 0.48,
            k * bellR * 0.28 - wag * 5,
            s * 0.88,
            k * bellR * 0.36 + wag2 * 4,
            s * (isCenter ? 1.32 : 1.15)
          );
          ctx.stroke();
        }
      } else if (c.kind === 'squid') {
        // Shaded deep-sea torpedo squid with glowing photophore dots & 6 flowing tentacles
        const mantleGrad = ctx.createLinearGradient(s * 0.9, 0, -s * 0.4, 0);
        mantleGrad.addColorStop(0, `rgba(${rgb}, ${(op * 0.44).toFixed(3)})`);
        mantleGrad.addColorStop(0.6, `rgba(${rgb}, ${(op * 0.18).toFixed(3)})`);
        mantleGrad.addColorStop(1, 'rgba(8, 8, 8, 0.35)');

        // Spear-shaped side mantle fins
        ctx.fillStyle = `rgba(${rgb}, ${(op * 0.25).toFixed(3)})`;
        ctx.strokeStyle = bodyStroke;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(s * 0.95, 0);
        ctx.lineTo(s * 0.52, -s * 0.52);
        ctx.lineTo(s * 0.35, -s * 0.18);
        ctx.lineTo(s * 0.35, s * 0.18);
        ctx.lineTo(s * 0.52, s * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Main mantle body
        ctx.fillStyle = mantleGrad;
        ctx.beginPath();
        ctx.moveTo(s * 0.95, 0);
        ctx.quadraticCurveTo(s * 0.25, -s * 0.34, -s * 0.36, -s * 0.18);
        ctx.lineTo(-s * 0.36, s * 0.18);
        ctx.quadraticCurveTo(s * 0.25, s * 0.34, s * 0.95, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Subtle eye + bioluminescent dots along mantle
        ctx.fillStyle = softDetail;
        ctx.beginPath();
        ctx.arc(-s * 0.22, -s * 0.08, 1.4, 0, Math.PI * 2);
        ctx.arc(s * 0.12, 0, 1.0, 0, Math.PI * 2);
        ctx.arc(s * 0.36, 0, 0.9, 0, Math.PI * 2);
        ctx.fill();

        // 6 flowing tentacles (2 longer feeding tentacles)
        for (let k = -2; k <= 2; k++) {
          const isLong = Math.abs(k) === 1;
          ctx.strokeStyle = `rgba(${rgb}, ${(op * (isLong ? 0.65 : 0.45)).toFixed(3)})`;
          ctx.lineWidth = isLong ? 1.15 : 0.8;
          ctx.beginPath();
          ctx.moveTo(-s * 0.36, k * s * 0.075);
          ctx.bezierCurveTo(
            -s * 0.72,
            k * s * 0.12 + wag * 4.5,
            -s * 1.05,
            k * s * 0.16 - wag * 4,
            -s * (isLong ? 1.55 : 1.22),
            k * s * 0.12 + wag2 * 3
          );
          ctx.stroke();
        }
      } else if (c.kind === 'octopus') {
        // Shaded bulbous octopus mantle + glowing eyes + 6 curled tentacles
        const headGrad = ctx.createRadialGradient(-s * 0.08, -s * 0.26, s * 0.05, 0, -s * 0.18, s * 0.48);
        headGrad.addColorStop(0, `rgba(${rgb}, ${(op * 0.45).toFixed(3)})`);
        headGrad.addColorStop(0.7, `rgba(${rgb}, ${(op * 0.16).toFixed(3)})`);
        headGrad.addColorStop(1, 'rgba(8, 8, 8, 0.35)');

        ctx.fillStyle = headGrad;
        ctx.strokeStyle = bodyStroke;
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.ellipse(0, -s * 0.2, s * 0.44, s * 0.36, -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Eyes
        ctx.fillStyle = `rgba(243, 232, 213, ${(op * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s * 0.16, -s * 0.05, 1.5, 0, Math.PI * 2);
        ctx.arc(-s * 0.06, -s * 0.05, 1.3, 0, Math.PI * 2);
        ctx.fill();

        // 6 gracefully curled tentacles
        for (let k = -2.5; k <= 2.5; k += 1) {
          ctx.strokeStyle = `rgba(${rgb}, ${(op * 0.6).toFixed(3)})`;
          ctx.lineWidth = Math.abs(k) < 1.5 ? 1.35 : 0.95;
          ctx.beginPath();
          ctx.moveTo(k * s * 0.12, s * 0.08);
          ctx.bezierCurveTo(
            k * s * 0.24 + wag * 4.5,
            s * 0.45,
            k * s * 0.36 - wag * 4,
            s * 0.78,
            k * s * 0.28 + wag2 * 5,
            s * 1.02
          );
          ctx.stroke();
        }
      } else if (c.kind === 'angler') {
        // Deep-sea anglerfish with sculpted dark body, jagged jaw & soft bioluminescent esca headlight
        const angGrad = ctx.createRadialGradient(s * 0.15, -s * 0.1, s * 0.05, 0, 0, s * 0.62);
        angGrad.addColorStop(0, `rgba(${rgb}, ${(op * 0.38).toFixed(3)})`);
        angGrad.addColorStop(0.72, `rgba(${rgb}, ${(op * 0.14).toFixed(3)})`);
        angGrad.addColorStop(1, 'rgba(6, 6, 8, 0.5)');

        // Tail fin
        ctx.fillStyle = `rgba(${rgb}, ${(op * 0.22).toFixed(3)})`;
        ctx.strokeStyle = bodyStroke;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-s * 0.52, 0);
        ctx.quadraticCurveTo(-s * 0.78, -s * 0.38 + wag * 3, -s * 1.02, -s * 0.3 + wag * 3);
        ctx.quadraticCurveTo(-s * 0.82, wag * 1.5, -s * 1.02, s * 0.3 + wag * 3);
        ctx.quadraticCurveTo(-s * 0.78, s * 0.38 + wag * 3, -s * 0.52, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Sculpted body + open underbite jaw
        ctx.fillStyle = angGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, s * 0.56, s * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Subtle eye glint
        ctx.fillStyle = softDetail;
        ctx.beginPath();
        ctx.arc(s * 0.28, -s * 0.12, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Curved dorsal stalk + warm bioluminescent esca lantern
        const lureX = s * 0.88;
        const lureY = -s * 0.2 + wag * 2.5;
        ctx.strokeStyle = bodyStroke;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(s * 0.22, -s * 0.38);
        ctx.bezierCurveTo(s * 0.56, -s * 0.78, s * 0.88, -s * 0.54, lureX, lureY);
        ctx.stroke();

        const lureGlow = ctx.createRadialGradient(lureX, lureY, 0, lureX, lureY, s * 0.46);
        lureGlow.addColorStop(0, `rgba(243, 232, 213, ${(op * 1.4).toFixed(3)})`);
        lureGlow.addColorStop(0.35, `rgba(${rgb}, ${(op * 0.85).toFixed(3)})`);
        lureGlow.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = lureGlow;
        ctx.beginPath();
        ctx.arc(lureX, lureY, s * 0.46, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Abyssal elongated lanternfish silhouette
        const abGrad = ctx.createLinearGradient(s * 0.7, 0, -s * 0.95, 0);
        abGrad.addColorStop(0, `rgba(${rgb}, ${(op * 0.4).toFixed(3)})`);
        abGrad.addColorStop(1, 'rgba(8, 8, 8, 0.25)');
        ctx.fillStyle = abGrad;
        ctx.strokeStyle = bodyStroke;
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.moveTo(s * 0.72, 0);
        ctx.quadraticCurveTo(0, -s * 0.38, -s * 0.98, wag * s * 0.24);
        ctx.quadraticCurveTo(0, s * 0.38, s * 0.72, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = `rgba(243, 232, 213, ${(op * 1.1).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s * 0.92, -s * 0.14 + wag * 2, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    let lastRenderMs = 0;
    let lastSimMs = performance.now();

    const renderFrame = (ms: number) => {
      const dt = Math.min(0.08, Math.max(0.001, (ms - lastSimMs) * 0.001));
      lastSimMs = ms;
      const t = ms * 0.001;

      ctx.clearRect(0, 0, w, h);

      // 1. Subtle underwater micro-bubbles / suspended particles
      for (const b of bubbles) {
        if (!prefersReducedMotion) {
          b.y += b.vy * dt;
          const pullX = pullToBottomCenter ? (w * 0.5 - b.x) * 0.03 * dt : 0;
          b.x += Math.sin(t * 1.4 + b.phase) * 0.28 + pullX;
          if (b.y < -12) {
            b.y = h + 12;
            b.x = Math.random() * w;
          } else if (b.y > h + 12) {
            b.y = -12;
            b.x = Math.random() * w;
          }
        }
        ctx.strokeStyle = `rgba(${rgb}, ${b.alpha.toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 2. Minimalist fish / creature outlines (spawn naturally from left, right & top edges)
      for (const c of creatures) {
        if (!prefersReducedMotion) {
          const pullX = pullToBottomCenter ? (w * 0.5 - c.x) * 0.022 * dt : 0;
          c.x += c.vx * dt + pullX;
          c.y += (c.vy + Math.sin(t * 1.2 + c.phase) * 4.5) * dt;

          const pad = c.size * 2.4;
          const outHoriz = (c.dir === 1 && c.x > w + pad) || (c.dir === -1 && c.x < -pad);
          const outVert = c.y > h + pad || c.y < -pad;

          if (outHoriz || outVert) {
            // Spawn evenly from left side (40%), right side (40%), and wide top (20%)
            const roll = Math.random();
            const spdMag = Math.max(8, Math.abs(c.vx));
            if (roll < 0.4) {
              c.dir = 1;
              c.vx = spdMag;
              c.x = -pad;
              c.y = h * (0.1 + Math.random() * 0.72);
            } else if (roll < 0.8) {
              c.dir = -1;
              c.vx = -spdMag;
              c.x = w + pad;
              c.y = h * (0.1 + Math.random() * 0.72);
            } else {
              c.dir = Math.random() > 0.5 ? 1 : -1;
              c.vx = c.dir * spdMag;
              c.x = w * (0.06 + Math.random() * 0.88);
              c.y = -pad;
            }
          }
        }
        drawCreature(c, t);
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
  }, [
    speciesKey,
    accentColor,
    count,
    minSize,
    maxSize,
    minOp,
    maxOp,
    speed,
    downwardDrift,
    pullToBottomCenter,
    bubbleCount,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full block z-[2]"
    />
  );
}
