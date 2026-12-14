import React, { useId } from 'react';

export interface GlowingFloraLayerProps {
  /** Active section 10% accent hex (e.g. #B85CFF Violet, #625BFF Indigo, #27B9FF Cyan) */
  color?: string;
  /** 'surface' = Page 01; 'midwater' = Page 02 denser; 'deepwater' = Page 03 dim abyssal tendrils */
  variant?: 'surface' | 'midwater' | 'deepwater';
}

/**
 * Seamless Side-Anchored Surreal Bioluminescent Flora Layer (pure SVG + CSS sway, 0 JS CPU, 0 blur filters).
 * Grows organically inward from the left & right margins with a soft vertical fade mask at top & bottom
 * so there is NEVER a harsh horizontal cut line between stacked sections. Strictly behind cards (z-[3]).
 */
export default function GlowingFloraLayer({
  color = '#B85CFF',
  variant = 'surface',
}: GlowingFloraLayerProps) {
  const uid = useId().replace(/:/g, '');
  const isMidwater = variant === 'midwater';
  const isDeep = variant === 'deepwater';
  const sideOpacity = isDeep ? 0.62 : isMidwater ? 0.92 : 0.82;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-[3]"
      style={{
        maskImage:
          'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)',
      }}
    >
      {/* LEFT SIDE-WALL FLORA CURVING ORGANICALLY FROM BEHIND THE EDGE */}
      <svg
        viewBox="0 0 260 520"
        fill="none"
        className="absolute -left-4 top-[18%] sm:top-[14%] w-[150px] sm:w-[240px] h-[74%]"
        style={{ opacity: sideOpacity }}
      >
        <defs>
          <radialGradient id={`flora-l-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F3E8D5" stopOpacity="0.82" />
            <stop offset="30%" stopColor={color} stopOpacity="0.62" />
            <stop offset="70%" stopColor={color} stopOpacity="0.14" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Long sweeping kelp frond emerging from mid-left wall */}
        <g className="animate-flora-sway" style={{ transformOrigin: '0px 380px' }}>
          <path
            d="M-12 420 C36 372 72 315 56 244 C42 184 96 138 78 76"
            stroke="#12131A"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M-12 420 C36 372 72 315 56 244 C42 184 96 138 78 76"
            stroke={color}
            strokeOpacity="0.46"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M54 275 Q92 258 88 232 Q62 246 56 268"
            fill={color}
            fillOpacity="0.12"
            stroke={color}
            strokeOpacity="0.38"
            strokeWidth="1"
          />
          <path
            d="M66 176 Q104 162 98 138 Q72 150 64 168"
            fill={color}
            fillOpacity="0.12"
            stroke={color}
            strokeOpacity="0.42"
            strokeWidth="1"
          />
          <circle cx="78" cy="76" r="20" fill={`url(#flora-l-${uid})`} />
          <circle cx="78" cy="76" r="2.6" fill="#FFFDF8" />
        </g>

        {/* Secondary curving anemone & tendril emerging from lower-left wall */}
        <g className="animate-flora-sway" style={{ transformOrigin: '0px 460px', animationDelay: '-2.1s' }}>
          <path
            d="M-8 470 C48 438 118 408 134 342 C144 302 116 264 136 228"
            stroke="#111218"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M-8 470 C48 438 118 408 134 342 C144 302 116 264 136 228"
            stroke={color}
            strokeOpacity="0.4"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <circle cx="136" cy="228" r="16" fill={`url(#flora-l-${uid})`} />
          <circle cx="136" cy="228" r="2.2" fill={color} />
        </g>

        {/* Extra branching sea-fan tendrils for midwater & deepwater */}
        {(isMidwater || isDeep) && (
          <g className="animate-flora-sway" style={{ transformOrigin: '0px 260px', animationDelay: '-3.4s' }}>
            <path
              d="M-10 265 Q42 238 92 204 M46 236 Q66 202 88 182 M62 222 Q94 224 114 212"
              stroke={color}
              strokeOpacity="0.34"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <circle cx="92" cy="204" r="11" fill={`url(#flora-l-${uid})`} />
            <circle cx="88" cy="182" r="9" fill={`url(#flora-l-${uid})`} />
          </g>
        )}

        {/* Floating bioluminescent spores */}
        <circle cx="112" cy="128" r="2.2" fill={color} opacity="0.65" />
        <circle cx="164" cy="296" r="1.8" fill="#F3E8D5" opacity="0.6" />
        <circle cx="186" cy="392" r="2.2" fill={color} opacity="0.52" />
      </svg>

      {/* RIGHT SIDE-WALL FLORA CURVING ORGANICALLY FROM BEHIND THE EDGE */}
      <svg
        viewBox="0 0 260 520"
        fill="none"
        className="absolute -right-4 top-[16%] sm:top-[12%] w-[150px] sm:w-[240px] h-[74%]"
        style={{ opacity: sideOpacity }}
      >
        <defs>
          <radialGradient id={`flora-r-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F3E8D5" stopOpacity="0.82" />
            <stop offset="30%" stopColor={color} stopOpacity="0.6" />
            <stop offset="70%" stopColor={color} stopOpacity="0.14" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="animate-flora-sway" style={{ transformOrigin: '260px 380px', animationDelay: '-1.1s' }}>
          <path
            d="M272 415 C224 368 188 310 204 240 C218 182 164 136 182 74"
            stroke="#12131A"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M272 415 C224 368 188 310 204 240 C218 182 164 136 182 74"
            stroke={color}
            strokeOpacity="0.44"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M206 270 Q168 254 172 228 Q198 242 204 264"
            fill={color}
            fillOpacity="0.12"
            stroke={color}
            strokeOpacity="0.38"
            strokeWidth="1"
          />
          <path
            d="M194 172 Q156 158 162 134 Q188 146 196 164"
            fill={color}
            fillOpacity="0.12"
            stroke={color}
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle cx="182" cy="74" r="20" fill={`url(#flora-r-${uid})`} />
          <circle cx="182" cy="74" r="2.6" fill="#FFFDF8" />
        </g>

        <g className="animate-flora-sway" style={{ transformOrigin: '260px 460px', animationDelay: '-2.8s' }}>
          <path
            d="M268 468 C212 436 144 406 128 340 C118 300 144 262 124 226"
            stroke="#111218"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M268 468 C212 436 144 406 128 340 C118 300 144 262 124 226"
            stroke={color}
            strokeOpacity="0.38"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <circle cx="124" cy="226" r="16" fill={`url(#flora-r-${uid})`} />
          <circle cx="124" cy="226" r="2.2" fill={color} />
        </g>

        {(isMidwater || isDeep) && (
          <g className="animate-flora-sway" style={{ transformOrigin: '260px 260px', animationDelay: '-4.1s' }}>
            <path
              d="M270 262 Q218 236 168 202 M214 234 Q194 200 172 180 M198 220 Q166 222 146 210"
              stroke={color}
              strokeOpacity="0.34"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <circle cx="168" cy="202" r="11" fill={`url(#flora-r-${uid})`} />
            <circle cx="172" cy="180" r="9" fill={`url(#flora-r-${uid})`} />
          </g>
        )}

        <circle cx="148" cy="124" r="2.2" fill={color} opacity="0.65" />
        <circle cx="96" cy="292" r="1.8" fill="#F3E8D5" opacity="0.58" />
        <circle cx="74" cy="390" r="2.2" fill={color} opacity="0.5" />
      </svg>
    </div>
  );
}
