'use client';

import React, { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';

export type DiverState =
  | 'idle'
  | 'sit'
  | 'swim'
  | 'thrust'
  | 'look'
  | 'panic'
  | 'grabbed'
  | 'thrown'
  | 'tumble'
  | 'unconscious'
  | 'wake'
  | 'land';

export interface DiverCharacterProps {
  /** Current behavioral animation state (11 supported states) */
  state?: DiverState;
  /** Active section 10% accent hex color (drives thruster flames, visor glint & chest LED) */
  accentColor?: string;
  /** Horizontal head/visor turn (-1 = far left, 0 = center, 1 = far right) for fake-3D look */
  lookX?: number;
  /** Thruster flame intensity override (0..1). Defaults per state when omitted. */
  thrustPower?: number;
  /** Facing direction: 1 = right, -1 = left */
  facing?: 1 | -1;
  /** Rendered pixel width (height scales proportionally at 180:220) */
  size?: number;
  /** Optional extra CSS class */
  className?: string;
}

const DEFAULT_THRUST_BY_STATE: Record<DiverState, number> = {
  idle: 0,
  sit: 0,
  swim: 0.22,
  thrust: 0.85,
  look: 0.12,
  panic: 1.0,
  grabbed: 0.15,
  thrown: 0.3,
  tumble: 0.45,
  unconscious: 0,
  wake: 0.55,
  land: 0.7,
};

/**
 * Reusable 2D Chibi Diver Hero Component (Layered SVG + GSAP).
 * - Suit stays Pale Ivory (#F3E8D5) & Obsidian Charcoal (#181818).
 * - Twin thruster flames, chest indicator & visor reflection dynamically take `accentColor`.
 * - Zero SVG blur filters: all glows use lightweight radial gradients for 60fps mobile performance.
 */
export default function DiverCharacter({
  state = 'idle',
  accentColor = '#FF6A00',
  lookX = 0,
  thrustPower,
  facing = 1,
  size = 132,
  className = '',
}: DiverCharacterProps) {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef<SVGSVGElement | null>(null);
  const bodyGroupRef = useRef<SVGGElement | null>(null);
  const helmetGroupRef = useRef<SVGGElement | null>(null);
  const visorGroupRef = useRef<SVGGElement | null>(null);
  const leftArmRef = useRef<SVGGElement | null>(null);
  const rightArmRef = useRef<SVGGElement | null>(null);
  const leftLegRef = useRef<SVGGElement | null>(null);
  const rightLegRef = useRef<SVGGElement | null>(null);
  const flameLeftRef = useRef<SVGGElement | null>(null);
  const flameRightRef = useRef<SVGGElement | null>(null);

  const effectiveThrust = Math.max(
    0,
    Math.min(1, thrustPower ?? DEFAULT_THRUST_BY_STATE[state])
  );
  const clampedLook = Math.max(-1, Math.min(1, lookX));

  // Fake-3D helmet visor shift & squash driven smoothly by lookX
  useEffect(() => {
    const visor = visorGroupRef.current;
    if (!visor) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shiftX = clampedLook * 9;
    const scaleX = 1 - Math.abs(clampedLook) * 0.14;

    if (prefersReducedMotion) {
      gsap.set(visor, { x: shiftX, scaleX, transformOrigin: '50% 50%' });
      return;
    }

    gsap.to(visor, {
      x: shiftX,
      scaleX,
      duration: 0.28,
      ease: 'power2.out',
      transformOrigin: '50% 50%',
    });
  }, [clampedLook]);

  // State machine animations via GSAP (compositor-friendly transform & opacity only)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const body = bodyGroupRef.current;
      const helmet = helmetGroupRef.current;
      const lArm = leftArmRef.current;
      const rArm = rightArmRef.current;
      const lLeg = leftLegRef.current;
      const rLeg = rightLegRef.current;
      const fL = flameLeftRef.current;
      const fR = flameRightRef.current;

      if (!body || !helmet || !lArm || !rArm || !lLeg || !rLeg) return;

      // Reset shared transforms before applying the new state's loop
      gsap.killTweensOf([body, helmet, lArm, rArm, lLeg, rLeg, fL, fR]);
      gsap.set([body, helmet, lArm, rArm, lLeg, rLeg], { clearProps: 'transform' });

      // Thruster flame scaling + subtle flicker
      if (fL && fR) {
        if (effectiveThrust <= 0.02) {
          gsap.set([fL, fR], { scaleY: 0, opacity: 0, transformOrigin: '50% 0%' });
        } else if (prefersReducedMotion) {
          gsap.set([fL, fR], {
            scaleY: 0.55 + effectiveThrust * 0.75,
            scaleX: 0.8 + effectiveThrust * 0.35,
            opacity: 0.85,
            transformOrigin: '50% 0%',
          });
        } else {
          gsap.set([fL, fR], {
            scaleY: 0.55 + effectiveThrust * 0.8,
            scaleX: 0.82 + effectiveThrust * 0.35,
            opacity: 0.8 + effectiveThrust * 0.2,
            transformOrigin: '50% 0%',
          });
          gsap.to([fL, fR], {
            scaleY: 0.45 + effectiveThrust * 0.95,
            opacity: 0.65 + effectiveThrust * 0.35,
            duration: state === 'panic' ? 0.07 : 0.14,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            transformOrigin: '50% 0%',
          });
        }
      }

      if (prefersReducedMotion) return;

      switch (state) {
        case 'idle': {
          gsap.to(body, { y: -4, duration: 1.9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
          gsap.to(lLeg, { rotation: 8, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 10%' });
          gsap.to(rLeg, { rotation: -8, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 10%' });
          gsap.to(lArm, { rotation: 5, duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '80% 18%' });
          gsap.to(rArm, { rotation: -5, duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '20% 18%' });
          break;
        }
        case 'sit': {
          // Perched calmly on the diving plank, legs dangling/swinging gently, subtle humming nod
          gsap.to(body, { y: -1.5, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
          gsap.to(helmet, { rotation: 5, duration: 1.35, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 85%' });
          gsap.fromTo(
            lLeg,
            { rotation: -26 },
            { rotation: -42, duration: 1.15, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 10%' }
          );
          gsap.fromTo(
            rLeg,
            { rotation: -40 },
            { rotation: -22, duration: 1.15, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 10%' }
          );
          gsap.set(lArm, { rotation: 10, transformOrigin: '80% 18%' });
          gsap.set(rArm, { rotation: -12, transformOrigin: '20% 18%' });
          break;
        }
        case 'swim': {
          gsap.to(body, { rotation: 10, y: -5, duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 50%' });
          gsap.to(lArm, { rotation: -24, duration: 0.85, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '80% 18%' });
          gsap.to(rArm, { rotation: 22, duration: 0.85, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '20% 18%' });
          gsap.to(lLeg, { rotation: 22, duration: 0.55, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 10%' });
          gsap.to(rLeg, { rotation: -22, duration: 0.55, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 10%' });
          break;
        }
        case 'thrust': {
          gsap.to(body, { rotation: -12, y: -3, duration: 0.35, ease: 'power2.out', transformOrigin: '50% 50%' });
          gsap.to(helmet, { rotation: 4, duration: 0.6, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 85%' });
          gsap.to([lArm, rArm], { rotation: 14, duration: 0.45, ease: 'power2.out', transformOrigin: '50% 18%' });
          gsap.to([lLeg, rLeg], { rotation: 12, duration: 0.45, ease: 'power2.out', transformOrigin: '50% 10%' });
          break;
        }
        case 'look': {
          gsap.to(body, { y: -3, duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
          gsap.to(helmet, { rotation: 9, duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 85%' });
          break;
        }
        case 'panic': {
          gsap.to(body, { x: 2.5, y: -3, rotation: -6, duration: 0.09, repeat: -1, yoyo: true, ease: 'none', transformOrigin: '50% 50%' });
          gsap.to(lArm, { rotation: -58, duration: 0.16, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '80% 18%' });
          gsap.to(rArm, { rotation: 58, duration: 0.16, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '20% 18%' });
          gsap.to(lLeg, { rotation: 30, duration: 0.13, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 10%' });
          gsap.to(rLeg, { rotation: -30, duration: 0.13, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 10%' });
          break;
        }
        case 'grabbed': {
          gsap.to(body, { rotation: -8, duration: 0.25, ease: 'power2.out', transformOrigin: '50% 30%' });
          gsap.to([lLeg, rLeg], { rotation: 18, duration: 0.35, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 10%' });
          gsap.to(lArm, { rotation: -35, duration: 0.25, ease: 'power2.out', transformOrigin: '80% 18%' });
          gsap.to(rArm, { rotation: 35, duration: 0.25, ease: 'power2.out', transformOrigin: '20% 18%' });
          break;
        }
        case 'thrown': {
          gsap.to(body, { rotation: 18, duration: 0.3, ease: 'power2.out', transformOrigin: '50% 50%' });
          gsap.to([lArm, rArm], { rotation: -42, duration: 0.3, ease: 'power2.out', transformOrigin: '50% 18%' });
          break;
        }
        case 'tumble': {
          gsap.to(body, { rotation: 360, duration: 1.05, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
          gsap.to([lArm, rArm], { rotation: -35, duration: 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 18%' });
          break;
        }
        case 'unconscious': {
          gsap.to(body, { rotation: 14, y: 6, duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 50%' });
          gsap.to(helmet, { rotation: 12, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 85%' });
          gsap.set(lArm, { rotation: 18, transformOrigin: '80% 18%' });
          gsap.set(rArm, { rotation: -18, transformOrigin: '20% 18%' });
          gsap.set(lLeg, { rotation: -8, transformOrigin: '50% 10%' });
          gsap.set(rLeg, { rotation: 10, transformOrigin: '50% 10%' });
          break;
        }
        case 'wake': {
          gsap.fromTo(
            body,
            { rotation: 14 },
            { rotation: 0, y: -4, duration: 0.9, ease: 'back.out(1.4)', transformOrigin: '50% 50%' }
          );
          gsap.fromTo(
            helmet,
            { rotation: 12 },
            { rotation: 0, duration: 0.8, ease: 'power2.out', transformOrigin: '50% 85%' }
          );
          break;
        }
        case 'land': {
          gsap.to(body, { y: 4, rotation: 0, duration: 0.45, ease: 'power2.out', transformOrigin: '50% 50%' });
          gsap.set(lLeg, { rotation: 4, transformOrigin: '50% 10%' });
          gsap.set(rLeg, { rotation: -4, transformOrigin: '50% 10%' });
          gsap.set(lArm, { rotation: 10, transformOrigin: '80% 18%' });
          gsap.set(rArm, { rotation: -10, transformOrigin: '20% 18%' });
          break;
        }
      }
    }, rootRef);

    return () => ctx.revert();
  }, [state, effectiveThrust]);

  const height = Math.round((size * 220) / 180);

  return (
    <svg
      ref={rootRef}
      width={size}
      height={height}
      viewBox="0 0 180 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`Chibi diver character (${state})`}
      className={`select-none overflow-visible ${className}`}
      style={{
        transform: facing === -1 ? 'scaleX(-1)' : undefined,
      }}
    >
      <defs>
        {/* Dynamic Thruster Outer Plasma Cone (tinted by active page 10% accent) */}
        <radialGradient id={`thruster-outer-${uid}`} cx="50%" cy="15%" r="85%">
          <stop offset="0%" stopColor="#FFF8EC" stopOpacity="0.95" />
          <stop offset="32%" stopColor={accentColor} stopOpacity="0.92" />
          <stop offset="72%" stopColor={accentColor} stopOpacity="0.32" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </radialGradient>

        {/* Visor Ambient Accent Sheen */}
        <linearGradient id={`visor-glint-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.42" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#080808" stopOpacity="0" />
        </linearGradient>

        {/* Helmet Shell Subtle Depth Shading */}
        <radialGradient id={`helmet-shell-${uid}`} cx="38%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="58%" stopColor="#F3E8D5" />
          <stop offset="100%" stopColor="#BFB7AA" />
        </radialGradient>
      </defs>

      <g ref={bodyGroupRef}>
        {/* BACK LAYER: Oxygen Tank + Twin Thruster Pack & Dynamic Flames */}
        <g id="thruster-pack">
          {/* Oxygen Tank Body */}
          <rect
            x="64"
            y="88"
            width="52"
            height="54"
            rx="14"
            fill="#232327"
            stroke="#3C3C42"
            strokeWidth="2"
          />
          {/* Tank Spine Detail */}
          <rect x="85" y="94" width="10" height="36" rx="5" fill="#141417" />
          <circle cx="90" cy="102" r="2.6" fill={accentColor} />

          {/* Left Thruster Nozzle */}
          <path d="M58 124 L69 124 L67 146 L52 146 Z" fill="#1E1E22" stroke="#484852" strokeWidth="1.5" />
          {/* Right Thruster Nozzle */}
          <path d="M111 124 L122 124 L128 146 L113 146 Z" fill="#1E1E22" stroke="#484852" strokeWidth="1.5" />

          {/* Left Thruster Flame */}
          <g ref={flameLeftRef} transform="translate(59, 146)">
            <ellipse cx="0" cy="18" rx="11" ry="22" fill={`url(#thruster-outer-${uid})`} />
            <ellipse cx="0" cy="9" rx="4.5" ry="11" fill="#FFFDF8" opacity="0.95" />
          </g>

          {/* Right Thruster Flame */}
          <g ref={flameRightRef} transform="translate(121, 146)">
            <ellipse cx="0" cy="18" rx="11" ry="22" fill={`url(#thruster-outer-${uid})`} />
            <ellipse cx="0" cy="9" rx="4.5" ry="11" fill="#FFFDF8" opacity="0.95" />
          </g>
        </g>

        {/* LEGS & FINS */}
        <g ref={leftLegRef}>
          <rect x="69" y="146" width="16" height="30" rx="8" fill="#18181B" stroke="#36363D" strokeWidth="1.8" />
          <rect x="69" y="158" width="16" height="10" rx="4" fill="#E6DCCB" />
          {/* Left Swim Fin */}
          <path d="M68 173 L85 173 L89 194 Q75 198 63 192 Z" fill="#2A2A30" stroke="#45454E" strokeWidth="1.5" />
        </g>

        <g ref={rightLegRef}>
          <rect x="95" y="146" width="16" height="30" rx="8" fill="#18181B" stroke="#36363D" strokeWidth="1.8" />
          <rect x="95" y="158" width="16" height="10" rx="4" fill="#E6DCCB" />
          {/* Right Swim Fin */}
          <path d="M95 173 L112 173 L117 192 Q105 198 91 194 Z" fill="#2A2A30" stroke="#45454E" strokeWidth="1.5" />
        </g>

        {/* ARMS */}
        <g ref={leftArmRef}>
          <rect x="44" y="102" width="18" height="36" rx="9" fill="#1B1B1F" stroke="#383840" strokeWidth="1.8" />
          <circle cx="53" cy="136" r="8" fill="#EAE2D3" stroke="#BDB5A6" strokeWidth="1.5" />
        </g>

        <g ref={rightArmRef}>
          <rect x="118" y="102" width="18" height="36" rx="9" fill="#1B1B1F" stroke="#383840" strokeWidth="1.8" />
          <circle cx="127" cy="136" r="8" fill="#EAE2D3" stroke="#BDB5A6" strokeWidth="1.5" />
        </g>

        {/* TORSO / SUIT CHESTPLATE */}
        <g id="suit-torso">
          <rect
            x="61"
            y="95"
            width="58"
            height="58"
            rx="20"
            fill="#F3E8D5"
            stroke="#C7BFB2"
            strokeWidth="2"
          />
          {/* Dark Waist Belt */}
          <rect x="64" y="136" width="52" height="10" rx="5" fill="#18181B" />
          {/* Chest Telemetry Core */}
          <rect x="77" y="108" width="26" height="18" rx="6" fill="#121215" stroke="#383840" strokeWidth="1.5" />
          <circle cx="90" cy="117" r="4" fill={accentColor} />
        </g>

        {/* OVERSIZED CHIBI HELMET (~38% height) */}
        <g ref={helmetGroupRef}>
          {/* Neck Collar Ring */}
          <rect x="65" y="88" width="50" height="12" rx="6" fill="#232327" stroke="#45454F" strokeWidth="1.5" />

          {/* Side Comms Pods */}
          <rect x="41" y="47" width="10" height="24" rx="5" fill="#25252A" stroke="#45454F" strokeWidth="1.5" />
          <rect x="129" y="47" width="10" height="24" rx="5" fill="#25252A" stroke="#45454F" strokeWidth="1.5" />
          <circle cx="44" cy="59" r="2" fill={accentColor} />
          <circle cx="136" cy="59" r="2" fill={accentColor} />

          {/* Helmet Dome */}
          <ellipse
            cx="90"
            cy="55"
            rx="42"
            ry="38"
            fill={`url(#helmet-shell-${uid})`}
            stroke="#BEB5A7"
            strokeWidth="2.2"
          />

          {/* Fake-3D Shifting Visor Group */}
          <g ref={visorGroupRef}>
            <rect
              x="56"
              y="33"
              width="68"
              height="44"
              rx="20"
              fill="#0B0C10"
              stroke="#2C2D34"
              strokeWidth="2.2"
            />
            {/* Inner Accent Reflection Sheen */}
            <rect
              x="58"
              y="35"
              width="64"
              height="40"
              rx="18"
              fill={`url(#visor-glint-${uid})`}
            />
            {/* Crisp Specular Glass Arc */}
            <path
              d="M66 44 Q78 38 98 40"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.55"
            />
            <circle cx="107" cy="43" r="2" fill="#FFFFFF" opacity="0.55" />
          </g>
        </g>
      </g>
    </svg>
  );
}
