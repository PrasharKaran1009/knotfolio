# ADR-002: Full-Bleed Viewport Cover Stage With Synchronized Percentage Anchors

**Status**: Accepted
**Date**: 2026-11-30
**Author**: Karan (Knot) & Antigravity
**Reversibility**: High

## 1. Context & Problem Statement
The sacred geometry backdrop has native dimensions `3671 × 1541` (aspect ratio `2.3822`). Both the meditating silhouette (`silhouette.png`) and the 7 chakra mandalas must remain pixel-locked to specific anchor nodes on that geometry across 16:9 laptops, 16:10 MacBooks, and 21:9 ultrawide monitors—without producing black letterbox bars on top/bottom or sides.

## 2. Relevant Constraints
- Zero black bars (letterboxing or pillarboxing) on any viewport aspect ratio.
- Child overlays (`silhouette.png` and all 7 chakra PNGs) must never drift off their dial coordinates when resizing the browser window.

## 3. Considered Options
### Option A: `object-contain` / Aspect-Ratio Bounded Box
- **Description**: Fit a `w-full aspect-[3671/1541]` container inside the viewport.
- **Pros**: Simple Tailwind classes; shows 100% of image edges.
- **Cons**: Leaves thick black bars at top and bottom on every 16:9 and 16:10 laptop screen. Explicitly rejected by user.

### Option B: Independent CSS `background-size: cover` + JavaScript Resize Coordinate Recalculation
- **Description**: Use `object-cover` on the background image and compute pixel `(x, y)` positions of all 7 chakras + silhouette in a `window.resize` React listener.
- **Pros**: Full-bleed background.
- **Cons**: Hydration layout jump before JS runs, complex resize math, jitter during smooth window resizing.

### Option C: Direct CSS Viewport Cover Stage Container
- **Description**: Size a centered stage container directly to the mathematical `cover` envelope of `3671 / 1541`:
  - `width: max(100vw, 238.222vh)`
  - `height: max(100vh, 41.978vw)`
  - `aspectRatio: 3671 / 1541`
  inside a `fixed inset-0 overflow-hidden` wrapper, and position all children (geometry, silhouette, 7 chakras) using exact percentages of that stage.
- **Pros**: Zero JavaScript resize calculation, zero hydration shift, zero black bars on every aspect ratio, 100% permanent coordinate synchronization across all layers.
- **Cons**: Surplus horizontal edges crop symmetrically on narrower screens (by design, since all interactive chakras lie within the central `36%–65%` horizontal safe zone).

## 4. Selected Approach & Rationale
Selected **Option C (Direct CSS Viewport Cover Stage)**. All 7 chakras sit within `X ∈ [36.15%, 65.13%]` and `Y ∈ [15.18%, 66.45%]`, keeping every interactive element safely inside the visible viewport on standard 16:9 / 16:10 laptop screens while completely eliminating letterboxing.

## 5. Explicit Assumptions
- Primary target viewport is laptop/desktop (`aspect ratio >= 1.25`). Very narrow portrait phones (`9:16`) may clip the outer left/right chakras (`Solar` at `36.15%`, `Heart` at `65.13%`) unless a dedicated mobile breakpoint is added later.

## 6. What Would Invalidate This Decision?
- If portrait mobile usability becomes a primary requirement and outer chakras (`Solar` / `Heart`) clip on `< 430px` screens (revisit: add responsive mobile orbital layout or compact Fast Lane landing for portrait viewports).

## 7. Consequences & Impact
- **Positive**: Eliminates letterboxing completely and guarantees sub-pixel alignment of all 7 mandalas and the silhouette with zero JS resize overhead.
- **Negative / Technical Debt**: Note that GSAP `rotationX`/`rotationY` applied directly to the `-translate-x-1/2 -translate-y-1/2` stage container in `SacredHeroArt.tsx:36` can lock computed pixel translations on resize; tilt should be moved to a dedicated wrapper or use `xPercent: -50, yPercent: -50`.

## 8. Verification & Revisit Conditions
- **Verification Method**: Inspect computed box dimensions and visual framing at 16:9 (`1920×1080`), 16:10 (`1440×900`), and ultrawide (`2560×1080`).
- **Revisit Date / Milestone**: Stage 1.7 polish / Stage 3 responsive audit.
