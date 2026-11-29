# Stage 2: The Spin-Expand-Iris Transition Engine

## 1. Goal & Deliverables
Implement the signature camera transition: clicking a chakra sun spins it with accelerating velocity, expands its glowing radial color to fill the viewport, and executes a circular iris reveal (`clip-path`) originating from the sun's click coordinates into the target route.

## 2. Technical Requirements
- **Transition Timeline Sequence (~1.4s first visit, ~600ms returning visitors)**:
  1. *Spin (0–600ms)*: Selected sun rotates rapidly with ease-in curve. Unselected suns scale down to 0.6 and fade to 0.2 opacity.
  2. *Expand (600–1100ms)*: Selected sun's radial gradient expands outwards, submerging the screen in its primary chakra hue.
  3. *Iris Reveal (1100–1400ms)*: Native browser `document.startViewTransition()` activates a dynamic `clip-path: circle(0% at [x]px [y]px)` to `circle(150% at [x]px [y]px)` revealing the loaded destination page.
- **Fallbacks & Controls**:
  - *Browser Fallback*: If `startViewTransition` is unsupported, use a Motion radial mask scale animation.
  - *Skip / Escape*: Pressing `Escape` or clicking mid-transition immediately snaps to the destination.
  - *Reverse Transition*: Clicking the back button or home mark collapses the iris back into the sun origin.
  - *Accessibility (prefers-reduced-motion)*: Completely bypasses spin and iris; performs a gentle 300ms crossfade.

## 3. Verification Criteria
1. Iris reveal center matches the exact screen coordinates of the clicked sun.
2. Returning visitor flag cuts transition duration to 600ms.
3. Pressing `Escape` instantly cancels motion and renders the destination.
4. `prefers-reduced-motion: reduce` renders clean crossfade without geometric motion.
