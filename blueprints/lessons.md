# Project Engineering Lessons & Failure Patterns

Record verified failure modes and actionable corrections encountered in Knotfolio.
Lessons recorded here remain project-specific unless promoted to universal core rules by explicit human approval across multiple unrelated domains (see `ksquare/KSQUARE.md` Section 5).

---

### LESSON-001: Never Fake Volumetric / Organic Digital Artwork With Procedural SVG
- **Trigger Condition**: When implementing hero visuals containing volumetric starlight mist, complex human anatomy, or shaded metallic mandala filigree from a reference concept image.
- **Observed Failure**: Hand-coded SVG `<path>` bezier curves rendered a cartoonish, lightbulb-shaped silhouette and flat vector approximation ("AI slop"), despite `npm run build` exiting with code 0.
- **Root Cause**: Procedural SVG vectors cannot reproduce painterly volumetric lighting or organic particle mist; relying on build exit code 0 masked the complete visual failure.
- **Evidence**: User screenshot review during Session 3–4 (archived in conversation artifacts) and subsequent purge of 21 legacy SVG components (`git status` deletion of `src/components/chakras/*`, `EtherealMeditator.tsx`, `MeditatingSilhouette.tsx`, etc.).
- **Corrective Approach**: Enforce KSquare Rule 14 (*Creative & Proprietary Assets*): use user-extracted high-resolution transparent raster PNGs (`silhouette.png`, `sacred_geometry_transparent.png`, 7 mandala PNGs) for organic art, and use code strictly for GPU shaders, coordinate math, and 60fps transform animations.
- **Applicable Domain**: Creative Frontend / Visual Asset Engineering
- **Confidence**: Confirmed
- **Date**: 2026-11-30
- **Source Task**: Stage 1 Hero Art Pivot (`06a8725`)

---

### LESSON-002: Decouple Static CSS Centering From Motion Transform Animations
- **Trigger Condition**: When applying `motion.div` `animate={{ scale: ... }}` directly on an element that also relies on CSS `transform: translateX(-50%)` or `translate(-50%, -50%)` for centering.
- **Observed Failure**: The meditating silhouette shifted off-center onto the right half of the viewport as soon as the breathing animation mounted.
- **Root Cause**: Motion computes and writes its own inline `transform` matrix (`scale(...)`), overwriting non-Motion `translateX(-50%)` inline/class transforms on the same DOM node.
- **Evidence**: User browser screenshot (`media_1795982216867_8216c2a2.jpg`) showing silhouette shifted right; fixed in `src/components/SacredHeroArt.tsx:96-112` by separating positioning onto a static wrapper `div` (`left-1/2 -translate-x-1/2`) and animating only its inner `motion.div` child.
- **Corrective Approach**: Always keep layout centering (`left-1/2 -translate-x-1/2`) on a static outer wrapper and mount `motion.div` or GSAP transform animations on a dedicated inner wrapper (or explicitly pass `xPercent: -50, yPercent: -50` in GSAP).
- **Applicable Domain**: React / Motion / GSAP / CSS Transforms
- **Confidence**: Confirmed
- **Date**: 2026-11-30
- **Source Task**: Stage 1 Silhouette Centering Fix (`06a8725`)

---

### LESSON-003: Use Direct Viewport Cover Math Instead of Aspect-Ratio Container Clamping for Full-Bleed Stages
- **Trigger Condition**: When rendering an ultrawide coordinate stage (`3671 × 1541`, ratio `2.3822`) on narrower 16:9 laptop viewports (`1920 × 1080`) while keeping child overlays mathematically aligned to the background.
- **Observed Failure**: Wrapping the stage in `w-full max-w-[2560px] aspect-[3671/1541]` with `object-contain` produced thick black horizontal letterbox bars at the top and bottom of the screen.
- **Root Cause**: Aspect-ratio width clamping fits the entire width inside `100vw`, causing height to shrink below `100vh` whenever the image aspect ratio is wider than the monitor's aspect ratio.
- **Evidence**: User screenshots (`media_1795983960117_77a8185a.png`, `media_1795983960119_73aa4050.png`) showing top/bottom black bars; fixed in `src/components/SacredHeroArt.tsx:73-77` via `width: max(100vw, 238.222vh)` and `height: max(100vh, 41.978vw)`.
- **Corrective Approach**: Compute full-bleed cover dimensions directly in viewport units (`max(100vw, (W/H)*100vh)` and `max(100vh, (H/W)*100vw)`) centered inside an `overflow-hidden` viewport wrapper so surplus edges bleed symmetrically while percentage coordinates for child layers remain locked.
- **Applicable Domain**: Responsive CSS / Full-Bleed Interactive Stages
- **Confidence**: Confirmed
- **Date**: 2026-11-30
- **Source Task**: Stage 1 Full-Bleed Cover Stage (`06a8725`)

---

### LESSON-004: Avoid Build-Time Network Font Fetches (`next/font/google`) in Sandboxed/Offline Environments
- **Trigger Condition**: Running `npm run build` in an environment without outbound DNS/network access when using `next/font/google`.
- **Observed Failure**: Production build crashed with `getaddrinfo ENOTFOUND fonts.googleapis.com`.
- **Root Cause**: `next/font/google` fetches font files over the network during `next build`.
- **Evidence**: Build failure output during Stage 0 initialization; resolved in `src/app/layout.tsx:26-29` and `tailwind.config.ts:29-33`.
- **Corrective Approach**: Load Google Fonts via `<link rel="stylesheet">` in `<head>` with clean system fallbacks in `tailwind.config.ts` (or self-host local `.woff2` files via `next/font/local` if zero external CDN dependency is required).
- **Applicable Domain**: Next.js / Build Portability
- **Confidence**: Confirmed
- **Date**: 2026-11-29
- **Source Task**: Stage 0 Foundations (`17e1c50`)

---

### LESSON-005: Enable `optimizePackageImports` for Large Icon Barrel Packages (`lucide-react`)
- **Trigger Condition**: Importing named icons from `lucide-react` in Next.js App Router development mode (`next dev`) without package import optimization.
- **Observed Failure**: Compiling `/section/[chakra]` resolved and compiled `1459 modules` (~2.1s compile, ~8.7s first load) despite only 5 icons being used.
- **Root Cause**: Next.js dev bundler traversed `lucide-react`'s root barrel file across 1,450+ icon modules.
- **Evidence**: User terminal screenshot (`media_1796050235890_0251c62e.png`) showing `Compiled /section/[chakra] in 2.1s (1459 modules)`; resolved in `next.config.ts:5-7` (`experimental.optimizePackageImports: ['lucide-react', 'motion/react']`).
- **Corrective Approach**: Explicitly list large barrel-export icon/animation packages in `next.config.ts` under `experimental.optimizePackageImports` and purge unused legacy components promptly after refactors.
- **Applicable Domain**: Next.js / Bundler Performance
- **Confidence**: Confirmed
- **Date**: 2026-11-30
- **Source Task**: Module Cleanup & Import Optimization (uncommitted working tree)

---

### LESSON-006: Never Apply Global `overflow: hidden` / `user-select: none` in `globals.css` When Inner Routes Need Scrolling
- **Trigger Condition**: Setting `overflow: hidden; user-select: none;` on `html, body` in `src/app/globals.css:20-21` to prevent scrollbars on the fixed full-bleed Hero (`/`).
- **Observed Failure**: All interior pages (`/section/[chakra]`) inherit `overflow: hidden` and `user-select: none`, blocking vertical scrolling on multi-section content pages (projects, timeline, resume) and preventing users from copying text.
- **Root Cause**: Hero-specific viewport locking was applied at the global document root instead of being scoped to the Hero container.
- **Evidence**: Observed directly in `src/app/globals.css:11-22` during KSquare V2 audit on 2026-12-01.
- **Corrective Approach**: Keep `html, body` scrollable (`overflow-x: hidden; overflow-y: auto`) and selectable globally; apply `fixed inset-0 overflow-hidden select-none` exclusively inside `SacredHeroArt.tsx`.
- **Applicable Domain**: Next.js / Global CSS Layout Architecture
- **Confidence**: Confirmed
- **Date**: 2026-12-01
- **Source Task**: KSquare V2 Repository Audit

---

### LESSON-007: Avoid WebGL Shaders, `filter: drop-shadow()`, `blur-xl`, and Multi-Megabyte Rotating PNGs on CPU-Only / Integrated-GPU PCs
- **Trigger Condition**: Running a 5× 4-octave WebGL fBm fragment shader alongside 7 continuously rotating `1254×1254` PNGs (`69.57 MB` uncompressed VRAM) with `filter: drop-shadow()`, animated `blur-xl`, `<feTurbulence>` film grain, and `[transform-style:preserve-3d]` GSAP mousemove tilt on a PC without a dedicated GPU.
- **Observed Failure**: Severe lag and browser/PC freezing on the Hero page (`/`).
- **Root Cause**: `filter: drop-shadow()` re-runs a full alpha-channel Gaussian blur pass on every rotated frame (`7 × 60fps = 420` passes/sec), stacking on top of CPU-emulated WebGL shading and 3D texture re-rasterization.
- **Evidence**: User hardware report ("my pc dont have gpu... lagging my pc and its freeze here") + forensic VRAM scan (`69.57 MB` -> `10.61 MB` VRAM, `19.25 MB` -> `0.90 MB` WebP disk after optimization).
- **Corrective Approach**: Resize active hero images to display-appropriate WebP (`320×320` chakras, `840×630` silhouette, `1920×806` geometry), replace `drop-shadow`/`blur-xl` with zero-filter CSS `radial-gradient` halos, drive idle spins via pure CSS `@keyframes` (`transform: rotate`), replace WebGL with pure CSS drifting radial-gradient nebula clouds, and use `gsap.quickTo` 2D parallax instead of `preserve-3d` tilt.
- **Applicable Domain**: Frontend Performance / CPU & iGPU Rendering
- **Confidence**: Confirmed
- **Date**: 2026-12-01
- **Source Task**: Hero CPU-Safe Optimization & Right Vertical Shortcut Tabs

