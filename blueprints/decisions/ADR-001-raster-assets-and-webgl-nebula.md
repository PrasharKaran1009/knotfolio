# ADR-001: Transparent Raster Assets + GPU WebGL Nebula Over Procedural SVG Hero Art

**Status**: Revised (Raster asset rule retained; WebGL nebula superseded by CPU-safe CSS/WebP pipeline per `LESSON-007`; UI direction awaiting `ADR-003`)
**Date**: 2026-11-30
**Author**: Karan (Knot) & Antigravity
**Reversibility**: Medium

## 1. Context & Problem Statement
Knotfolio's Hero (`/`) requires an ethereal starlight-mist meditating figure, golden sacred geometry dials, 7 intricate chakra mandalas, and a non-cluttered deep-space backdrop. Initial attempts to hand-code the silhouette and mandalas as procedural SVG paths produced cartoonish visual quality ("AI slop"). Later, using a static ultrawide nebula JPEG/PNG with bright purple side-clouds competed visually with the foreground chakras and made the scene feel static compared to the clean void on inner pages.

## 2. Relevant Constraints
- Must render at sustained 60fps on standard laptop GPUs without Three.js bundle bloat.
- Visual fidelity must match the user's high-resolution concept artwork without cartoonish approximations.
- Must respect KSquare Rule 14 (*Creative & Proprietary Assets*: do not silently fabricate organic art via procedural code).

## 3. Considered Options
### Option A: Pure Procedural SVG + CSS Gradients
- **Description**: Generate meditating silhouette, yantra rings, and 7 chakra mandalas via inline JSX `<svg>` paths.
- **Pros**: Tiny file size, infinite vector zoom.
- **Cons**: Cannot replicate volumetric starlight mist or painted filigree lighting; empirically rejected by user after visual inspection.

### Option B: Full Three.js 3D Scene (All UI + Assets inside WebGL Canvas)
- **Description**: Render nebula, silhouette, chakras, and tooltips inside a single Three.js WebGL scene.
- **Pros**: Unified 3D camera and post-processing pipeline.
- **Cons**: Heavy bundle overhead (~150KB+ gzipped), blurry text/tooltips on high-DPI screens, complex raycasting for accessible DOM buttons, higher battery drain on laptops.

### Option C: Hybrid Layered Pipeline (Raw WebGL Nebula + Transparent Raster PNGs + DOM/Motion/GSAP)
- **Description**: Render deep-space volumetric clouds via a lightweight raw WebGL fBm fragment shader (`CosmicDeepSpaceCanvas.tsx`), layer isolated transparent PNGs (`sacred_geometry_transparent.png`, `silhouette.png`, 7 mandala PNGs), and drive interactions with DOM + Motion + GSAP.
- **Pros**: Authentic digital-art fidelity, zero Three.js dependency, crisp accessible DOM tooltips/routes, serene dark deep-space backdrop that eliminates static purple cloud clutter.
- **Cons**: Larger static image payload (PNGs in `public/assests/hero/`) requiring future WebP optimization; WebGL requires graceful fallback if GPU context is unavailable.

## 4. Selected Approach & Rationale
Selected **Option C (Hybrid Layered Pipeline)**. It delivers the exact visual fidelity of the user's extracted artwork while giving the hero living deep-space motion at 60fps with minimal JavaScript footprint.

## 5. Explicit Assumptions
- Target visitors use modern desktop/laptop browsers supporting WebGL 1.0 (with clean CSS `#040308` + `StarfieldCanvas` fallback if disabled).
- Active hero assets will be optimized (e.g., WebP compression and unused raw source cleanup) before public launch.

## 6. What Would Invalidate This Decision?
- If mobile/low-power devices experience LCP > 3.0s due to PNG asset sizes (revisit: convert active PNGs to WebP/AVIF and remove unused source files from `public/`).
- If future requirements demand interactive 3D mesh deformation of the figure itself (revisit: introduce Three.js selectively).

## 7. Consequences & Impact
- **Positive**: 21 obsolete procedural SVG components purged; Hero matches the user's exact artistic vision with living GPU space clouds.
- **Negative / Technical Debt**: Raw source images (`background.png`, `concept.png`, `knotfolio_cosmic_background_3671x1541.png`, `sacred_geometry_clean.png`, `silhouette(white background).png`) still occupy ~13 MB in `public/assests/hero/` and should be pruned before production deploy.

## 8. Verification & Revisit Conditions
- **Verification Method**: `npx tsc --noEmit`, `npm run build`, and user visual confirmation at `http://localhost:3000`.
- **Revisit Date / Milestone**: Stage 3 (Pre-launch performance & asset hygiene audit).
