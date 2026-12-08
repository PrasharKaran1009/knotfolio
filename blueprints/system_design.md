# System Design Specification: Knotfolio v2.0

## 1. Architecture Overview
Knotfolio is a dual-lane Next.js 15 App Router web application combining a GPU-accelerated, asset-backed interactive hero with fast, direct reviewer access:

1. **The Cosmic Experience Lane (Interactive Client Stage — `/`)**:
   - Full-bleed viewport `cover` stage locked to the `3671 × 1541` sacred geometry coordinate space.
   - Stacked 4-layer visual pipeline:
     - **Layer 0**: GPU WebGL GLSL fractional Brownian motion (fBm) deep-space nebula canvas (`CosmicDeepSpaceCanvas.tsx`).
     - **Layer 1**: Isolated transparent golden sacred geometry & lotus floor (`public/assests/hero/sacred_geometry_transparent.png`).
     - **Layer 2**: Centered ethereal mist meditating silhouette (`public/assests/hero/silhouette.png`) with Motion breathing cycle.
     - **Layer 3**: 7 user-extracted transparent chakra mandala PNGs (`ChakraInteractiveOverlay.tsx`) with continuous idle rotation, hover aura/tooltips, and 3D forward camera-dive zoom (`scale: 1 -> 18`, `rotate: 1080deg`) transitioning into `/section/[chakra]`.
   - GSAP handles the initial cinematic boot sequence and subtle 3D mouse perspective tilt (`rotationX`/`rotationY` up to `±1.4°`).

2. **The Professional Fast Lane & Chakra Realms (Persistent Header + `/section/[chakra]`)**:
   - Persistent `TwoLanesHeader` provides instant dropdown access to Resume (`/section/thirdeye`), Projects (`/section/solar`), GitHub, Direct Email (`/section/crown`), and a 432Hz Web Audio ambient toggle (`AudioToggle.tsx`).
   - Dynamic route `src/app/section/[chakra]/page.tsx` renders each of the 7 themed realms (`crown`, `thirdeye`, `throat`, `heart`, `solar`, `sacral`, `root`) with a persistent left-edge Chakra Rail for rapid switching and a "Return to Orbit" action.

```
+-----------------------------------------------------------------------------------------+
|                                    KNOTFOLIO SYSTEM                                     |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|  [ RootLayout: src/app/layout.tsx ]                                                     |
|   ├── Film Grain Overlay (.film-grain)                                                  |
|   ├── StarfieldCanvas (2D Canvas twinkling stars, z-0)                                  |
|   ├── TwoLanesHeader (Experience / Fast Lane Dropdown / 432Hz AudioToggle, z-40)        |
|   └── <main>                                                                            |
|        ├── Route "/" (HomePage -> SacredHeroArt.tsx)                                    |
|        │    ├── Layer 0: CosmicDeepSpaceCanvas (WebGL fBm nebula + mouse parallax)      |
|        │    └── Full-Bleed Cover Stage [max(100vw, 238.222vh) x max(100vh, 41.978vw)]   |
|        │         ├── GSAP Boot Timeline + 3D Mouse Perspective Tilt (±1.4°)             |
|        │         ├── Layer 1: sacred_geometry_transparent.png                           |
|        │         ├── Layer 2: silhouette.png (centered at left:50%, top:12.85%)         |
|        │         └── Layer 3: ChakraInteractiveOverlay (7 transparent PNG mandalas)     |
|        │                      └── Click -> 3D Spin/Zoom + Radial Wash -> router.push    |
|        │                                                                                |
|        └── Route "/section/[chakra]" (ChakraSectionPage)                                |
|             ├── Left Chakra Rail (7-node vertical spine switcher)                       |
|             ├── Chakra-colored ambient radial backdrop                                  |
|             └── Realm content (Root | Sacral | Solar | Heart | Throat | 3rdEye | Crown) |
+-----------------------------------------------------------------------------------------+
```

---

## 2. Component Boundaries & Modularity
Active components in `src/components/` (all legacy procedural SVG components purged):

- **`CosmicDeepSpaceCanvas.tsx`** (`src/components/CosmicDeepSpaceCanvas.tsx`):
  - Self-contained raw WebGL (`webgl` / `experimental-webgl`) fullscreen quad renderer.
  - Compiles vertex + fBm fragment shaders, caps DPR at `1.5x` for 60fps on laptop GPUs, applies eased mouse parallax, and cleans up WebGL buffers/programs/listeners on unmount.
- **`SacredHeroArt.tsx`** (`src/components/SacredHeroArt.tsx`):
  - Orchestrates the full-bleed `cover` coordinate stage (`3671 / 1541`), GSAP intro timeline + 3D perspective tilt, `sacred_geometry_transparent.png`, `silhouette.png`, and mounts `ChakraInteractiveOverlay`.
- **`ChakraInteractiveOverlay.tsx`** (`src/components/ChakraInteractiveOverlay.tsx`):
  - Holds `CHAKRA_NODES` coordinate registry (percentage `xPercent`, `yPercent` anchored to `3671 × 1541` nodes) and paths to the 7 transparent PNG mandalas in `public/assests/hero/chakras/`.
  - Manages hover tooltips, concentric resonance rings, ambient glow, and click-to-route forward zoom transition.
- **`TwoLanesHeader.tsx`** (`src/components/TwoLanesHeader.tsx`):
  - Fixed top bar (`z-40`) with brand link, `AudioToggle`, Experience link, and Fast Lane popover dropdown.
- **`AudioToggle.tsx`** (`src/components/AudioToggle.tsx`):
  - Native Web Audio API dual-sine harmonic drone (`216Hz` + `432Hz`) with soft gain ramp and cleanup on unmount.
- **`StarfieldCanvas.tsx`** (`src/components/StarfieldCanvas.tsx`):
  - Lightweight 2D Canvas rendering 110 twinkling stars across all routes.
- **`src/types/chakra.ts`**:
  - Canonical `ChakraConfig` interface and `CHAKRAS` registry defining `id`, `name`, `sanskrit`, `color`, `glowColor`, `route`, `sectionTitle`, `tagline`, and `spineY`.

---

## 3. Technology Stack & Key Libraries
- **Language / Runtime**: TypeScript 5.7 / Node.js v24.13.0
- **Framework**: Next.js 15.5.29 (App Router, React 19)
- **Styling**: Tailwind CSS 3.4.16 + custom cosmic/chakra theme tokens (`tailwind.config.ts`)
- **Animation & Graphics**:
  - Raw WebGL GLSL shader (`CosmicDeepSpaceCanvas.tsx`) — zero Three.js bundle bloat
  - `motion/react` v12.4.2 for reactive hover/breathing/exit transitions
  - `gsap` v3.12.5 for boot choreography and 3D stage perspective tilt
  - User-provided high-resolution transparent PNG assets (`public/assests/hero/`)
- **Icons**: `lucide-react` v0.468.0 with `experimental.optimizePackageImports: ['lucide-react', 'motion/react']` in `next.config.ts`
- **Audio**: Browser-native Web Audio API (zero external audio files or libraries)
- **Planned (Stage 2+ / Content Layer)**: Structured TypeScript data modules (`src/data/`) for projects (`Emagine`, `Ksquare`, `3D-Eval-Engine`, `prompt-shield`), skills, experience, and resume metadata; optional Zod/MDX only when project count exceeds static data module scale.

---

## 4. Concurrency, State & Error Budgets
- **State Isolation**:
  - Client-only React state (`hoveredId`, `activeChakra`, `fastLaneOpen`, `isPlaying`). No global mutable singletons or shared server state.
  - WebGL and Web Audio contexts are created inside `useEffect` / user gesture handlers and explicitly released on unmount.
- **Compositor & GPU Budget**:
  - WebGL canvas caps `devicePixelRatio` at `1.5` to prevent thermal throttling on high-DPI laptop screens.
  - DOM animations strictly target `transform` and `opacity`.
- **Failure Recovery**:
  - If WebGL is unavailable, `CosmicDeepSpaceCanvas` silently exits and `#040308` + `StarfieldCanvas` remain active.
  - If Web Audio is blocked by browser autoplay policy, `AudioToggle` catches exceptions cleanly without breaking navigation.
  - If Google Fonts CDN is unreachable, system typography fallbacks render cleanly.

---

## 5. Verification Strategy (Discovered Project Checks)
*Verified directly against `package.json` and CLI execution on 2026-12-01:*
- **Unit Test Suite**: `NOT CONFIGURED` (no test script or test framework in `package.json`).
- **Integration / E2E Test Suite**: `NOT CONFIGURED`.
- **Linter**: `NOT CONFIGURED` (`npm run lint` invokes deprecated `next lint`, which has no ESLint config file and exits with code 1 after printing an interactive setup prompt).
- **Typechecker**: `npx tsc --noEmit` (configured via `tsconfig.json` strict mode).
- **Build / Packaging**: `npm run build` (`next build` — compiles TypeScript, validates routes, generates static/dynamic bundles).
- **Runtime / Health Check**: `npm run dev` on `http://localhost:3000` (manual browser check required; sandboxed commands cannot expose persistent servers to the user's browser without unsandboxed execution).
- **Visual Inspection**: Manual user browser inspection at `http://localhost:3000` and `/section/[chakra]` (mandatory for all UI/layout/shader changes; a passing build does NOT prove visual correctness).
- **Domain-Specific Checks**: Asset path resolution check (verify all image `src` URLs exist on disk under `public/`).
