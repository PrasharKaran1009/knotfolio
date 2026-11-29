# System Design Specification: Knotfolio v2.0

## 1. Architecture Overview
Knotfolio is structured as a dual-lane static/SSR Next.js application designed to run with zero client-side hydration thrashing. It divides the user experience into two decoupled layers:
1. **The Cosmic Experience Lane (Interactive Client Layer)**: Driven by React, Motion (`motion/react`), and native browser View Transitions. It manages the SVG meditating hero, 7 orbital suns, hit-area tolerance buffers, and the spin-expand-iris navigation pipeline.
2. **The Professional Fast Lane (Server-Rendered / Direct Route Layer)**: Immediate server-rendered pages (`/projects`, `/resume`, `/skills`, `/about`, `/contact`) with direct URLs, instantaneous keyboard access, clean semantic HTML, and persistent Fast-Lane headers/footers for hiring managers.

```
+-----------------------------------------------------------------------------------------+
|                                    KNOTFOLIO SYSTEM                                     |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|  [ Fast Lane Navigation Header (Persistent) ]                                           |
|  Resume (PDF) | GitHub | Direct Email | Quick Projects List                             |
|                                                                                         |
|  +-----------------------------------+   +-------------------------------------------+  |
|  |       LANDING HERO RUNTIME        |   |           CONTENT & REGISTRY ENGINE       |  |
|  | - Starfield 2D Canvas             |   | - content/projects/<slug>/project.json    |  |
|  | - Parametric SVG Silhouette       |   | - documentation.mdx                       |  |
|  | - Orbital Chakra Suns (Motion)    |   | - Zod Build-Time Schema Validator         |  |
|  | - Spring-Spine Alignment Engine   |   | - Type-Safe Project Registry Loader       |  |
|  | - Hit-Area Tolerance Controller   |   +-------------------------------------------+  |
|  +-----------------------------------+                         |                        |
|                  | (Selection Event)                           v                        |
|                  v                                 +-------------------------+          |
|  +-----------------------------------+             |  DYNAMIC SECTION PAGES  |          |
|  |     VIEW TRANSITIONS ENGINE       |             |  Root (#FF3B4E): Intro  |          |
|  | 1. Spin acceleration (0-600ms)    |             |  Sacral (#FF8A3D): Skill|          |
|  | 2. Radial Expand (600-1100ms)      |------------>|  Solar (#FFD23F): Pillar|          |
|  | 3. Iris circle clip-path reveal   |             |  Heart (#2EE59D): Exper |          |
|  | 4. Motion fallback for old engine |             |  Throat (#37B7FF): Cred |          |
|  | 5. Skip / Reduced-Motion bypass   |             |  3rdEye (#7B6CFF): PDF  |          |
|  +-----------------------------------+             |  Crown (#C77DFF): Contact          |
|                                                    +-------------------------+          |
|                                                                |                        |
|  [ Persistent Chakra Rail Navigation (Left Edge) ] <-----------+                        |
+-----------------------------------------------------------------------------------------+
```

## 2. Component Boundaries & Modularity
- **`ChakraUniverse` (Client Component)**:
  - Manages the planetary orbit state machine: `IDLE_ORBIT` $\rightarrow$ `ALIGNING_TO_SPINE` $\rightarrow$ `HOVER_PREVIEW` $\rightarrow$ `TRIGGER_TRANSITION` $\rightarrow$ `RETURN_TO_ORBIT`.
  - Coordinates an invisible hit-area polygon enclosing the silhouette and spinal coordinates to prevent cursor-drop flicker.
- **`ViewTransitionCoordinator` (Hook/Utility)**:
  - Wraps Next.js router transitions inside `document.startViewTransition()` where supported.
  - Injects dynamic CSS `::view-transition-new(root)` circle clip-path with origin coordinates `(x, y)` derived from the clicked sun's bounding box.
- **`ChakraThemeWrapper` (Layout Component)**:
  - Injects CSS custom properties dynamically per section:
    `--chakra-hue`, `--chakra-glow`, `--chakra-tint`, `--chakra-surface`.
  - Uses modern OKLCH color calculations so perceived luminance remains identical across all 7 distinct colors.
- **`ProjectRegistry` (Build-Time / Server Component)**:
  - Scans `content/projects/*` at build time.
  - Validates all fields against `ProjectSchema` via Zod.
  - Exposes typed methods: `getAllProjects()`, `getProjectBySlug(slug)`.
- **`ProjectCarousel` (Client Component)**:
  - Headless Embla Carousel wrapper with mouse wheel gestures, momentum snapping, and keyboard navigation (`ArrowLeft`, `ArrowRight`, `Enter`).
- **`ChakraRail` (Persistent Navigation Component)**:
  - Fixed 7-dot spinal rail pinned to viewport left edge on all interior section pages.

## 3. Technology Stack & Key Libraries
- **Language / Runtime**: TypeScript 5.x / Node.js 24.x
- **Framework**: Next.js 15+ (App Router, React 19, Server Components)
- **Styling**: Tailwind CSS v3/v4 + CSS Custom Properties (OKLCH color space)
- **Animation & Physics**: 
  - `motion` (formerly Framer Motion, imported from `motion/react`) for spring state transitions.
  - GSAP v3 for composite timeline synchronization (spin + expand + iris).
  - Native browser `document.startViewTransition()` API with Motion fallback.
- **Carousel Engine**: `embla-carousel-react` with wheel gesture plugin.
- **Content Engine**: Next.js built-in MDX with Zod schema verification.
- **Icons & Graphics**: Pure hand-crafted parametric SVG (no heavy icon fonts or bloated bundle dependencies).
- **Audio Engine**: Lightweight Web Audio API oscillator/synthesized harmonic drone with mute persistence in `localStorage`.

## 4. Concurrency, State & Error Budgets
- **State Isolation**:
  - Global state is strictly limited to UI preferences: `audioEnabled: boolean`, `reducedMotion: boolean`, and `visitedBefore: boolean`.
  - Stored in `sessionStorage` / `localStorage` with safe hydration fallbacks to avoid SSR layout mismatch.
- **Compositor Budget**:
  - Animations are strictly limited to `transform` and `opacity`.
  - `will-change` hints are applied selectively during transitions and removed on complete to free GPU texture memory.
- **Failure Recovery**:
  - If View Transitions API is unavailable, the fallback pipeline executes a smooth Motion radial scale crossfade.
  - If JavaScript is completely disabled, Fast-Lane links provide 100% accessible standard HTML server navigation.
