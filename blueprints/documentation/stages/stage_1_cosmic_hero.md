# Stage 1: The Cosmic Hero & Seven Suns

## 1. Goal & Deliverables
Build the signature interactive centerpiece: a centered meditating vector silhouette, a 2D canvas starfield, and seven orbiting chakra suns that spring into spinal alignment on figure hover with zero cursor-drop flicker.

## 2. Technical Requirements
- **Parametric Vector Artwork**:
  - Meditating figure crafted as a clean SVG silhouette (`viewBox="0 0 800 800"`).
  - Ambient breathing aura: subtle scale `[1.0, 1.03, 1.0]` and opacity pulse over 6.0 seconds.
  - Symmetrical sacred-geometry/circuit line art background at low opacity (6–10%).
  - Parallax responsiveness: SVG transforms gently on cursor position with low-pass damping.
- **Starfield Canvas**:
  - Lightweight 2D canvas backdrop rendering ~80–120 twinkling celestial particles.
  - Zero Three.js or heavy WebGL overhead; uses `requestAnimationFrame` with delta time.
- **The Seven Suns Orbit & Alignment Mechanics**:
  - Orbit physics: Sun particles revolve around the figure in an elliptical trajectory (~50–60s per complete cycle).
  - Phase offsets: Irregular angular distribution to feel organic rather than mechanical.
  - Alignment spring: On hover over the figure, orbit pauses and suns transition to their vertical spinal positions:
    1. Crown: Violet (`#C77DFF`)
    2. Third Eye: Indigo (`#7B6CFF`)
    3. Throat: Sky Blue (`#37B7FF`)
    4. Heart: Emerald (`#2EE59D`)
    5. Solar Plexus: Gold (`#FFD23F`)
    6. Sacral: Amber-Orange (`#FF8A3D`)
    7. Root: Crimson (`#FF3B4E`)
  - Mono-spaced preview labels fade in beside each sun on hover.
- **Hit-Area Buffer**:
  - Invisible hit boundary encompassing the silhouette and spinal column.
  - 600ms exit-delay buffer before reverting to orbit if the cursor grazes the edge.

## 3. Verification Criteria
1. Frame rate maintains stable 60fps on laptop screens during continuous orbit.
2. Figure hover cleanly triggers spring alignment with zero jitter.
3. Rapidly moving the cursor across the figure border does not cause flickering.
4. Mono preview labels show correct text for each chakra.
