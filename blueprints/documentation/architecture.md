# Architecture Deep-Dive: Knotfolio v2.0

*(Synced to implemented architecture on 2026-12-01; supersedes initial parametric-SVG/orbit draft.)*

## 1. End-to-End User Experience & Interaction Model
Knotfolio operates on two complementary navigation lanes:

### Lane 1: The Cosmic Experience Lane (`/`)
1. **Initial Boot**: `CosmicDeepSpaceCanvas.tsx` initializes a fullscreen raw WebGL fBm nebula shader immediately on mount (`#040308` fallback if WebGL is unavailable). GSAP fades in `sacred_geometry_transparent.png` and `silhouette.png` sequentially (`SacredHeroArt.tsx:16-31`).
2. **Spatial Framing**: The `3671 × 1541` stage uses direct CSS viewport `cover` geometry (`width: max(100vw, 238.222vh)`, `height: max(100vh, 41.978vw)`) so all layers stay mathematically aligned with zero letterboxing on any aspect ratio (`ADR-002`).
3. **Ambient Living State**:
   - WebGL cosmic gas clouds drift continuously and parallax smoothly toward cursor position (`u_mouse` lerp `0.05`).
   - GSAP applies subtle `±1.4°` 3D stage perspective tilt on `mousemove`.
   - The 7 transparent chakra mandalas rotate continuously at alternating directions (`42s–54s` cycles) while the mist silhouette breathes over a `6s` cycle.
4. **Hover & Click Dive**:
   - Hovering any chakra scales it to `1.12×`, intensifies its color-matched aura glow, emits dual pulsing concentric rings, and opens a sacred glassmorphic tooltip.
   - Clicking a chakra launches a 1.0s forward camera dive (`scale: 1 -> 18`, `rotate: 1080deg`) with expanding shockwaves and a radial color wash before routing to `/section/[chakra]`.

### Lane 2: The Fast Lane (Persistent Header + Chakra Rail)
1. **Fixed Header (`TwoLanesHeader.tsx`)**: Always accessible at `z-40` with Experience toggle, 432Hz Web Audio ambient toggle (`AudioToggle.tsx`), and Fast Lane dropdown (Resume PDF, Projects, GitHub, Direct Email).
2. **Interior Spine Navigation (`src/app/section/[chakra]/page.tsx`)**: Fixed left-edge 7-node Chakra Rail lets visitors jump directly between any realm or click **Return to Orbit** (`/`).

---

## 2. Color Palette & Chakra Mapping
Defined in `tailwind.config.ts` and `src/types/chakra.ts`:

| Chakra | Sanskrit | Hex Accent | Route | Domain |
|---|---|---|---|---|
| **Crown** | Sahasrara | `#C77DFF` | `/section/crown` | Contact & Synthesis |
| **Third Eye** | Ajna | `#7B6CFF` | `/section/thirdeye` | Resume & Credentials |
| **Throat** | Vishuddha | `#37B7FF` | `/section/throat` | Achievements & Honors |
| **Heart** | Anahata | `#2EE59D` | `/section/heart` | Experience & Journey |
| **Solar Plexus** | Manipura | `#FFD23F` | `/section/solar` | The 4 Flagship Project Pillars |
| **Sacral** | Svadhisthana | `#FF8A3D` | `/section/sacral` | Skills Constellation |
| **Root** | Muladhara | `#FF3B4E` | `/section/root` | Identity & Philosophy |

---

## 3. Performance & Asset Pipeline Architecture
- **Shader Efficiency**: `CosmicDeepSpaceCanvas.tsx` caps canvas DPR at `1.5` (`Math.min(window.devicePixelRatio || 1, 1.5)`) and runs a lightweight 4-octave fBm shader with zero external WebGL frameworks.
- **Bundler Hygiene**: `next.config.ts` enables `experimental.optimizePackageImports: ['lucide-react', 'motion/react']` to prevent barrel-import compilation of 1,450+ unused icon modules.
- **Planned Optimization (Stage 3)**: Convert active hero PNGs (~19.2 MB total across 9 files) to WebP/AVIF and remove ~17.3 MB of unused source PNGs from `public/assests/hero/`.

---

## 4. Content & Data Architecture (Stage 2 Target)
For v1 (4 flagship projects: `Emagine`, `Ksquare`, `3D-Eval-Engine`, `prompt-shield` + resume credentials), portfolio data will live in a clean, strictly typed TypeScript data module (`src/data/portfolio.ts`) paired with `public/resume.pdf`.
- **Scaling Trigger (Stage 4)**: Introduce file-based `content/projects/<slug>/documentation.mdx` + Zod build-time validation only if project count exceeds 8 or requires long-form technical articles.
