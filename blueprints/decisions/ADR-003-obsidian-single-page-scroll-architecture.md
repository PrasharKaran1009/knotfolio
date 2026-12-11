# ADR-003: Dark-Cinematic Obsidian Single-Page Scroll Architecture & 5-Plane Depth Hero

**Status**: Proposed (Awaiting User Approval Before Code Changes)
**Date**: 2026-12-08
**Author**: Karan (Knot) & Antigravity
**Reversibility**: Medium

## 1. Context & Problem Statement
While Knotfolio v2.0 works reliably and passes all technical checks, its multi-route purple cosmic aesthetic feels visually flashy rather than calm, dark-cinematic engineering craft. Furthermore, clicking into separate `/section/[chakra]` pages breaks continuous storytelling flow.

The new product direction transitions Knotfolio to:
1. **60–30–10 Dark-Cinematic Identity**: `60%` Obsidian Black (`#080808` / `#101010` / `#181818`), `30%` Warm Ivory (`#F3E8D5`, **Manrope** + **JetBrains Mono**), and `10%` Electric Orange (`#FF7A1A`), reserving the **7 Chakra Colors** (`#B85CFF`, `#625BFF`, `#27B9FF`, `#31D879`, `#FFD52A`, `#FF8C24`, `#FF3030`) strictly as secondary localized light/node accents.
2. **Continuous Single-Page Scroll Choreography (`/`)**:
   - **Screen 1 (Split Intro Hero)**: Minimal top-left `(K)` scroll-to-top mark; left three-tone headline (`Engineering / Systems with / Purpose. |`), bio, and `Explore My Work →` CTA; right-shifted meditating figure on dark volcanic peaks + lotus + astrolabe + 7 vertical spinal chakras.
   - **Screen 2 (Centered & Zoomed Chakra Hub)**: Scroll-scrubbed transition smoothly slides the multi-layer figure stage from right-of-center to dead-center (`50%` X) and scales it up, exposing interactive spinal chakra buttons that smooth-scroll directly to each section.
   - **Screens 3–9 (Top-Down 7-Chakra Sections + Right 7-Dot Nav Rail)**: Continuous vertical flow through the reappointed recruiter-first IA:
     - `01. Crown` — Introduction & Resume
     - `02. Third Eye` — Project Showcase
     - `03. Throat` — Project Documentation
     - `04. Heart` — Experience
     - `05. Solar Plexus` — Achievements
     - `06. Sacral` — Foundations & Education
     - `07. Root` — Contact

## 2. Relevant Constraints
- **No-GPU / CPU-Safe 60fps Budget (`LESSON-007`)**: Must run smoothly on laptops without discrete GPUs—no heavy fullscreen WebGL shaders, no `filter: drop-shadow()` on animated layers, no `blur-xl` loops.
- **Authentic Art Fidelity (`LESSON-001` & KSquare Rule 11)**: Never fake sculpted human anatomy or volcanic terrain with cartoonish SVG paths; use clean extracted/reference-generated high-res WebP raster planes paired with crisp vector geometry (lotus/astrolabe) and lightweight procedural ribbon/water overlays.
- **Backward Route Compatibility**: Existing `/section/[chakra]` links should redirect cleanly to `/#<mapped-section>` so bookmarks never 404.
- **Full `prefers-reduced-motion` Accessibility**: Disable scroll-pin scrubbing and continuous ribbon/water loops when reduced motion is requested.

## 3. Considered Options

### Option A: Wheel-Hijacked Discrete Fullpage Slider (JS Scroll Jacking)
- **Description**: Lock `overflow: hidden` globally and intercept `wheel`/`touchmove` events to snap forcefully between Screen 1, Screen 2, and Sections `01–07`.
- **Pros**: Exact slide framing.
- **Cons**: Frustrating UX on trackpads (momentum scroll traps), breaks variable-height sections (`02. Projects`, `03. Documentation`, `01. Resume`), harms accessibility and native browser find-in-page.

### Option B: Native Continuous Scroll + Pinned GSAP `ScrollTrigger` Stage (Screen 1 → Screen 2) + 5-Plane Parallax & Lightweight Canvas Ribbons
- **Description**:
  - Keep native browser scrolling (`html, body` scrollable).
  - Use a `200vh` sticky/pinned top stage (`position: sticky; top: 0; height: 100vh`) scrubbed by scroll progress (`0.0 -> 1.0`) to fade left hero text and glide/scale the 5-plane centerpiece from right-of-center (`translate3d(16%, 0, 0) scale(0.92)`) to dead-center (`translate3d(0%, 0, 0) scale(1.06)`).
  - Split the centerpiece into **5 true depth planes**: (1) Vector 8-petal wireframe lotus + orange astrolabe ring, (2) Separated distant obsidian mountains WebP, (3) Separated rim-lit meditating figure on pedestal WebP + 7 spinal chakra buttons, (4) Animated CSS/SVG warm water-ripple reflection bands, and (5) Lightweight 2D `<canvas>` multi-strand flowing orange contour ribbons (`~30` thin Bézier strands, `< 0.5ms/frame` CPU).
  - Render Sections `01. Crown` → `07. Root` below as semantic `<section id="...">` targets tracked via `IntersectionObserver` by the Right 7-Dot Nav Rail.
- **Pros**: Buttery native trackpad/mouse scrolling, zero scroll-trapping inside tall sections, authentic multi-plane 3D parallax depth, real flowing ribbons & water at `< 1ms` CPU cost, works cleanly on mobile and reduced-motion.
- **Cons**: Requires clean extraction/generation of isolated high-res Mountain and Meditator WebP layers before assembly.

### Option C: Full Three.js 3D Mesh Scene (3D Terrain + 3D Human Model + Shader Water)
- **Description**: Model the mountains, water, ribbons, and meditator in Three.js WebGL.
- **Pros**: True 3D camera movement.
- **Cons**: Directly violates the no-GPU / CPU-safe constraint (`LESSON-007`), bloats bundle size (`+150 kB+`), and risks visual mismatch with the user's exact concept art.

## 4. Selected Approach & Rationale
Recommend **Option B (Native Continuous Scroll + Sticky Scrubbed 5-Plane Stage + Semantic Sections)**. It achieves the exact cinematic slide-and-zoom from the two concept mockups with living flowing ribbons and water while preserving 60fps CPU-only performance and frictionless recruiter scrolling.

## 5. Explicit Assumptions
- High-resolution isolated layers (distant mountains WebP + rim-lit meditating figure WebP) will be extracted/generated from the user's centered concept art and visually approved by the user before wiring final coordinates.
- Phase 3A builds Screen 1, Screen 2, `(K)` scroll-to-top, the Right 7-Dot Rail, and clean styled section shells for `01. Crown` → `07. Root`; Phase 3B populates detailed content (including user-provided facts for Pine Training Academy, schooling, and certifications).

## 6. What Would Invalidate This Decision?
- If the extracted/generated raster layers fail user visual inspection (fallback: import 2K transparent/black-ground exports directly from the user's original image generator).
- If 2D `<canvas>` ribbon animation exceeds `2ms/frame` on low-power CPUs (fallback: pause canvas offscreen via `IntersectionObserver` as soon as user scrolls past Screen 2 into `01. Crown`).

## 7. Consequences & Impact
- **Positive**: Eliminates flashy cosmic clutter, establishes a cohesive `60-30-10` Obsidian/Ivory/Orange brand, aligns chakra sequence (`01. Crown` → `07. Root`) with optimal HR/recruiter scanning order, and pauses hero animations automatically once scrolled into content sections.
- **Negative / Technical Debt**: Replaces `SacredHeroArt.tsx` and re-maps `CHAKRAS` designations; legacy `/section/[chakra]` routes become lightweight redirects to `/#<id>`.

## 8. Verification & Revisit Conditions
- **Verification Method**: User approval of isolated layer previews → `npm run lint` (`0` warnings), `npx tsc --noEmit` (`0` errors), updated `npm test` suite, `npm run build`, and live browser inspection of scroll scrub, 5-plane depth, flowing ribbons/water, and anchor navigation at `http://localhost:3000`.
- **Revisit Milestone**: End of Phase 3A (Hero & Scroll Skeleton) via `KSquare: review`.
