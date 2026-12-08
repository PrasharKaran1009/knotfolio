# Stage 1: The Living Cosmic Hero & Seven Sacred Mandalas

*(Synced to actual implementation on 2026-12-01; supersedes initial parametric-SVG draft — see `blueprints/decisions/ADR-001` and `ADR-002`.)*

## 1. Goal & Deliverables
Build the signature interactive centerpiece on `/`: a full-bleed cosmic viewport stage combining a GPU WebGL deep-space nebula, clean transparent golden sacred geometry, an ethereal mist meditating silhouette, and 7 user-extracted transparent chakra mandala PNGs that gently rotate, bloom on hover, and execute a 3D spin-and-dive zoom transition on click.

## 2. Implemented Architecture & Technical Requirements
- **Layer 0 — GPU WebGL Deep-Space Nebula (`src/components/CosmicDeepSpaceCanvas.tsx`)**:
  - Raw WebGL fragment shader running 4-octave Fractional Brownian Motion (fBm) noise in deep obsidian/midnight-indigo void tones (`#040308` base).
  - Eased mouse parallax (`u_mouse` lerp factor `0.05`) and DPR capped at `1.5x` for sustained 60fps on laptop GPUs.
- **Full-Bleed Cover Coordinate Stage (`src/components/SacredHeroArt.tsx`)**:
  - Direct CSS viewport math: `width: max(100vw, 238.222vh)`, `height: max(100vh, 41.978vw)`, `aspectRatio: 3671 / 1541`.
  - Guarantees zero letterboxing / zero black bars on 16:9, 16:10, and ultrawide screens while keeping all child percentage coordinates permanently synchronized.
  - GSAP intro fade/scale boot sequence + subtle `±1.4°` 3D mouse perspective tilt (`perspective: 1400px`).
- **Layer 1 — Clean Sacred Geometry (`public/assests/hero/sacred_geometry_transparent.png`)**:
  - Isolated golden rings and floor lotus with heavy static purple side-clouds dissolved to transparency so the living WebGL nebula shows through.
- **Layer 2 — Ethereal Mist Meditator (`public/assests/hero/silhouette.png`)**:
  - Static positioning wrapper (`left-1/2 -translate-x-1/2 top-[12.85%]`, `width: 45.57%`) decoupled from Motion's inner 6-second breathing animation (`scale: [1, 1.015, 1]`).
- **Layer 3 — 7 Interactive Chakra Mandalas (`src/components/ChakraInteractiveOverlay.tsx`)**:
  - Exact percentage coordinates aligned to `3671 × 1541` background dial nodes:
    1. Crown (`Sahasrara` · `#C77DFF`): `49.99%, 15.18%`
    2. Third Eye (`Ajna` · `#7B6CFF`): `39.25%, 27.51%`
    3. Throat (`Vishuddha` · `#37B7FF`): `60.56%, 27.51%`
    4. Solar Plexus (`Manipura` · `#FFD23F`): `36.15%, 47.31%`
    5. Heart (`Anahata` · `#2EE59D`): `65.13%, 47.31%`
    6. Sacral (`Svadhisthana` · `#FF8A3D`): `41.60%, 66.45%`
    7. Root (`Muladhara` · `#FF3B4E`): `58.35%, 66.45%`
  - Hover: `1.12x` scale, intensified neon drop-shadow, dual concentric pulsing rings, and sacred glassmorphic tooltip.
  - Click: `scale: 1 -> 18` forward camera dive, `1080deg` spin, radial color wash, and navigation to `/section/[chakra]`.

## 3. Remaining Polish Items (Tracked in Stage 1.7)
- Add keyboard `Enter`/`Space` handler on chakra nodes (`ChakraInteractiveOverlay.tsx:161`) and `Escape` transition skip.
- Respect `prefers-reduced-motion` for WebGL motion, breathing, and GSAP tilt.
- Decouple GSAP `rotationX`/`rotationY` tilt from `-translate-x-1/2 -translate-y-1/2` centering so window resizing never offsets the stage.

## 4. Verification Criteria
1. `npx tsc --noEmit` and `npm run build` exit with code 0.
2. All 9 referenced hero image assets exist under `public/assests/hero/`.
3. Manual browser confirmation at `http://localhost:3000`: zero black bars, centered silhouette, smooth WebGL clouds, aligned mandalas, and clean click-dive into `/section/[chakra]`.
