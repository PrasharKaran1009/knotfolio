# Stage 3A: Dark-Cinematic Obsidian Single-Page Scroll Redesign

**Status**: Active (`KSquare v2.0.0`, governed by `ADR-003`)  
**Visual References**: `page 1.png` (`1672×941`, Split Hero) & `page 2.png` (`1672×941`, Centered Hub)  
**Design System**: 60% Obsidian Black (`#080808` / `#101010`), 30% Warm Ivory (`#F3E8D5`), 10% Electric Orange (`#FF7A1A`), `Manrope` + `JetBrains Mono`, 7 Chakra colors strictly as secondary light/artwork accents.

---

## 1. Architecture & 5-Plane Depth Stack
1. **Plane 1 (Far Background — `0.45×` parallax)**: Clean dark volcanic mountain range & dark water basin (`public/assets/obsidian/mountains_bg.webp`) derived from `page 2.png` without baked ribbons/UI.
2. **Plane 2 (Mid-Back Vector)**: Crisp `<svg>` geometric orange astrolabe arcs & subtle rotating compass accents (`AstrolabeLotusSvg.tsx`).
3. **Plane 3 (Hero Focal Plane — `1.0×`)**: Exact rim-lit meditating figure + pedestal + 8-petal lotus extracted from `page 2.png` (`public/assets/obsidian/meditator_core.webp`) + 7 interactive vertical spinal chakra hotspots (`SpinalChakraNodes.tsx`) locked to exact centerline coordinates.
4. **Plane 4 (Base Water Plane — `0.85×`)**: Animated horizontal warm orange reflection ripples & shoreline glints (`WaterReflectionLayer.tsx`).
5. **Plane 5 (Foreground — `1.35×` parallax)**: Living multi-strand orange topographic contour ribbons (`FlowingRibbonsCanvas.tsx`, 2D `<canvas>`, DPR ≤ 1.5, auto-paused offscreen via `IntersectionObserver`).

## 2. Scroll & Navigation Choreography
- **Sticky `220vh` Hero Track (`ObsidianScrollHero.tsx`)**:
  - `progress = 0.0` (**Page 1**): Left 3-tone headline (`Engineering` / `Systems with` / `Purpose. |`), 2-line bio, `Explore My Work →` orange pill; 5-plane centerpiece shifted right (`translate3d(17%, 0, 0) scale(0.92)`).
  - `progress: 0.0 → 1.0` (**Page 1 → Page 2**): Left copy fades & drifts left; centerpiece glides smoothly to dead-center and zooms (`translate3d(0%, 0, 0) scale(1.08)`) with multi-plane parallax; bottom `(↓)` cue and 7 interactive spinal chakra callouts fade in.
- **Persistent Minimal Chrome**:
  - Top-left `(K)` circular orange badge (`BrandMark.tsx`) → smooth-scrolls to top (Page 1).
  - Right-edge vertical 7-dot orange rail (`RightDotRail.tsx`) → tracks active section via `IntersectionObserver` and smooth-scrolls to `#crown`..`#root`.
- **7 Reappointed Chakra Section Shells (Phase 3A — scaffolded as styled scroll targets)**:
  - `01. Crown (#crown)` — Introduction & Resume (`#B85CFF`)
  - `02. Third Eye (#thirdeye)` — Project Showcase (`#625BFF`)
  - `03. Throat (#throat)` — Project Documentation (`#27B9FF`)
  - `04. Heart (#heart)` — Experience (`#31D879`)
  - `05. Solar Plexus (#solar)` — Achievements (`#FFD52A`)
  - `06. Sacral (#sacral)` — Foundations & Education (`#FF8C24`)
  - `07. Root (#root)` — Contact (`#FF3030`)
- Legacy `/section/[chakra]` routes redirect cleanly to `/#<chakra>`.

## 3. Definition of Done (DoD)
| Criterion | Verification Method | Expected Observable Evidence |
| :--- | :--- | :--- |
| Asset extraction & payload budget | Python/Sharp check + `public/` size | `meditator_core.webp` & `mountains_bg.webp` exist, non-empty; total `public/` `< 3.0 MB`. |
| Type safety, lint, tests & SSG build | `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build` | All 4 commands exit `0` with 0 errors/warnings. |
| Visual fidelity & scroll choreography | Headless browser screenshots + DOM checks at Page 1, Page 2, and `#crown`..`#root` | Page 1 split hero & Page 2 centered zoom match `page 1.png`/`page 2.png`; spinal nodes & right rail scroll to all 7 anchors; `(K)` returns to top. |
