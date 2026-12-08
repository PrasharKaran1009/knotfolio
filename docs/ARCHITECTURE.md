# Knotfolio — System Architecture

This document describes the **verified, actual architecture** of Knotfolio as implemented in `src/`. Every module, route, data flow, and constraint below corresponds directly to checked-in source code.

---

## 1. Architectural Pattern

Knotfolio is a **component-based, static-first Next.js 15 App Router frontend application** with zero backend API routes, zero databases, and zero authentication layers.

- **Server Components** own static route generation (`generateStaticParams`), per-route metadata (`generateMetadata`), invalid-slug 404 enforcement (`notFound()`), root HTML framing (`layout.tsx`, `page.tsx`), and purely decorative CSS backdrops (`StarfieldBackdrop.tsx`, `CosmicNebulaBackdrop.tsx`).
- **Client Components** own interactive hero transitions, GSAP 2D parallax, keyboard navigation, skill/project filtering, native Web Audio synthesis, and clipboard copy workflows.
- **Typed Static Modules** (`src/types/chakra.ts`, `src/data/portfolio.ts`, `src/config/site.ts`) serve as the build-time single source of truth.

---

## 2. Application Startup & Execution Flow

1. **Root Shell (`src/app/layout.tsx` — Server Component)**:
   - Resolves canonical metadata via `SITE_CONFIG` and `getSiteUrl()` (`src/config/site.ts`).
   - Loads Google Fonts (`Fraunces`, `Space Grotesk`, `JetBrains Mono`) via `<link rel="stylesheet">` with clean system fallbacks so offline/sandboxed builds never fail.
   - Mounts persistent global chrome around `<main>`:
     - `StarfieldBackdrop` (Server Component): 22 deterministic pure-CSS twinkling stars governed by `.animate-star-twinkle` and `@media (prefers-reduced-motion: reduce)`.
     - `SiteHeader` (Client Component): Top-left `Knotfolio` home link + top-right `AudioToggle` (432Hz Web Audio harmonic drone).
     - `RightChakraTabs` (Client Component): Fixed right-side vertical shortcut rail (desktop/tablet) and compact horizontal bottom bar (mobile) providing instant 1-click access to `Orbit` (`/`) and all 7 `/section/[chakra]` routes with `aria-current="page"` state.

2. **Hero Entry Route (`/` → `src/app/page.tsx` → `src/components/SacredHeroArt.tsx`)**:
   - Mounts `CosmicNebulaBackdrop` (pure CSS multi-plane drifting radial-gradient deep-space clouds).
   - Sizes a centered full-bleed viewport `cover` stage to `width: max(100vw, 238.222vh)` and `height: max(100vh, 41.978vw)` (`aspectRatio: 3671 / 1541`), eliminating black letterboxing bars across laptop and ultrawide ratios while keeping child percentages locked.
   - Runs a one-time GSAP opacity boot timeline and binds a passive `mousemove` handler driving `gsap.quickTo` 2D parallax (`±14px` X, `±10px` Y; disabled when `prefers-reduced-motion: reduce`).
   - Layers `sacred_geometry.webp` (Layer 1), `silhouette.webp` with pure CSS 6s breathing (Layer 2), and `ChakraInteractiveOverlay` (Layer 3).
   - Clicking or pressing `Enter`/`Space` on any mandala triggers an 850ms Motion spin-zoom dive + radial portal wash before calling `router.push('/section/<id>')` (`Escape` skips delay; `prefers-reduced-motion` navigates immediately; unmount cleanup cleanly cancels pending timers without interfering with active dives).

3. **Pre-Rendered Chakra Realms (`/section/[chakra]` → `src/app/section/[chakra]/page.tsx`)**:
   - `generateStaticParams()` statically pre-renders all 7 valid slugs (`crown`, `thirdeye`, `throat`, `heart`, `solar`, `sacral`, `root`) at build time.
   - `generateMetadata()` produces per-chakra `<title>` and `<meta name="description">` metadata.
   - Unknown slugs invoke Next.js `notFound()`, returning HTTP 404 with `src/app/not-found.tsx`.
   - Valid slugs render `src/components/SectionRealmView.tsx` (Client Component), which renders the chakra atmospheric glow, animated emblem header, the matching component from `src/components/realms/`, and persistent footer actions (`Return to Orbit` `<Link>`, `View Resume`, `GitHub`).

4. **Error & 404 Boundaries (`src/app/error.tsx`, `src/app/not-found.tsx`)**:
   - Client runtime errors are caught by `error.tsx`, which logs only `error.digest` (when present) and renders safe retry/home actions without exposing internal stack traces.
   - Missing routes render `not-found.tsx` with direct navigation back to Orbit or Projects.

---

## 3. Module Boundaries & Responsibilities

| Module | File Path(s) | Responsibility |
| :--- | :--- | :--- |
| **Canonical Chakra Registry** | `src/types/chakra.ts` | Single source of truth for `ChakraId`, `ChakraConfig`, `ChakraRealmProps`, `CHAKRAS`, `getChakraById()`, and `isValidChakraId()`. |
| **Portfolio Data Store** | `src/data/portfolio.ts` | Static typed records for `PROFILE`, `PROJECTS` (4 GitHub repos), `EXPERIENCES`, `SKILLS` (23 skills linked to proof slugs), and `ACHIEVEMENTS` (6 honors). |
| **Site Config** | `src/config/site.ts` | Centralized metadata defaults and resilient `NEXT_PUBLIC_SITE_URL` URL resolution (`getSiteUrl()`). |
| **Clipboard Hook** | `src/hooks/useClipboard.ts` | Reusable copy-to-clipboard state machine (`'idle' \| 'copied' \| 'error'`) with `execCommand` fallback and unmount timer cleanup. |
| **Hero Stage** | `src/components/SacredHeroArt.tsx`, `CosmicNebulaBackdrop.tsx`, `ChakraInteractiveOverlay.tsx` | Full-bleed viewport cover framing, pure CSS drifting clouds, GSAP 2D parallax, and 7 rotating WebP mandalas with click-dive routing. |
| **Global Navigation & Audio** | `src/components/SiteHeader.tsx`, `RightChakraTabs.tsx`, `AudioToggle.tsx`, `StarfieldBackdrop.tsx` | Persistent top bar, instant right-side 7-chakra shortcut rail, native Web Audio 216Hz/432Hz synthesizer with autoplay resume & unsupported state, and pure CSS twinkling stars. |
| **Realm Dispatcher & Views** | `src/components/SectionRealmView.tsx`, `src/components/realms/{Root,Sacral,Solar,Heart,Throat,ThirdEye,Crown}Realm.tsx` | Domain views: identity & engineering tenets, interactive skill-to-proof constellation, 4 flagship project pillars (`?project=<slug>` query sync + modifier-safe arrow keys), experience timeline, dynamically tallied hackathon/hardware wall, inline `/resume.pdf` viewer, and copyable contacts + `mailto:` composer. |
| **Recovery Boundaries** | `src/app/error.tsx`, `src/app/not-found.tsx` | Branded runtime error recovery UI and 404 screen. |

---

## 4. State Management Architecture

No external global state library (Redux, Zustand, Jotai) is needed or installed. Every state slice is strictly local to the component that owns it:

- **`ChakraInteractiveOverlay`**: `hoveredId`, `activeChakra`, and `navTimerRef` (with unmount-only timer cleanup isolated from the `Escape` listener).
- **`SacredHeroArt`**: `selectedChakra` (dims silhouette while diving into a chakra).
- **`SacralRealm`**: `activeCategory` and `selectedSkill` (local domain filter and proof-of-work inspector).
- **`SolarRealm`**: `activeIndex` (synchronized from `?project=<slug>` URL query param via `useSearchParams()` inside `<Suspense>`, plus modifier-safe keyboard arrow navigation).
- **`CrownRealm`**: controlled `mailto:` form fields (`senderName`, `subject`, `message`) + non-blocking `draftOpened` feedback state.
- **`AudioToggle`**: `status` (`'off' | 'on' | 'unsupported'`) + refs managing `AudioContext`, `GainNode`, dual `OscillatorNode`s, and fade-out cleanup timer.
- **`useClipboard`**: `status` (`'idle' | 'copied' | 'error'`), `copiedKey`, and unmount-safe reset timer.

---

## 5. Performance & CPU-Safe Rendering Architecture

Knotfolio is deliberately engineered for smooth playback on **CPU-only / integrated-GPU laptops**:

- **Zero WebGL fragment shaders** and **zero 60fps 2D Canvas loops**.
- **Zero CSS `filter: drop-shadow()`, zero animated `blur-xl`, zero fullscreen `<feTurbulence>` filters, and zero `[transform-style:preserve-3d]` mouse tilt** on the Hero.
- All continuous idle motion (7 mandala spins, silhouette breathing, nebula cloud drift, starfield twinkle) runs on compositor-thread CSS `@keyframes` (`transform` / `opacity`) and halts cleanly under `@media (prefers-reduced-motion: reduce)`.
- Active hero images are right-sized WebP assets in `public/assets/hero/opt/`: **`918.4 KB` (~0.90 MB) disk / `10.61 MB` VRAM** (down from `19.25 MB` disk / `69.57 MB` VRAM).
- `next.config.ts` enables `experimental.optimizePackageImports: ['lucide-react', 'motion/react']` to prevent icon barrel compilation overhead.

---

## 6. Security & External Boundaries

- **HTTP Security Headers (`next.config.ts`)**: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN` (allows same-origin `/resume.pdf` inline iframe while blocking third-party clickjacking), `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- **External Integrations**: Google Fonts CSS stylesheet (`fonts.googleapis.com`), outbound verified links (`rel="noopener noreferrer"`) to GitHub, Vercel demos, LinkedIn, and LeetCode, plus native `mailto:` / `tel:` protocol triggers.
- **Secrets Management**: Zero API keys, tokens, or database credentials are required or stored. Optional `NEXT_PUBLIC_SITE_URL` is documented in `.env.example`.

---

## 7. Architecture Diagrams

- **Rendered SVG Diagram**: [`docs/architecture.svg`](./architecture.svg) (also embedded in root [`README.md`](../README.md))
- **Mermaid Source**: [`docs/architecture.mmd`](./architecture.mmd)
