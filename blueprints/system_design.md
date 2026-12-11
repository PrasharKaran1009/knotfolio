# System Design Specification: Knotfolio v2.0 (Active Baseline)

*(Reflects verified actual codebase on disk as of 2026-12-08 per KSquare Rule 8. For the proposed Dark-Cinematic Obsidian Single-Page Scroll UI redesign awaiting implementation approval, see `blueprints/decisions/ADR-003-obsidian-single-page-scroll-architecture.md`.)*

## 1. Architecture Overview
Knotfolio is a static-first **Next.js 15.5.29 App Router** frontend application (`React 19.3`, `TypeScript 5.9` strict mode) with zero backend APIs, zero database dependencies, and zero runtime secrets:

1. **Persistent Root Layout (`src/app/layout.tsx` — Server Component)**:
   - Resolves site metadata via `SITE_CONFIG` and `getSiteUrl()` (`src/config/site.ts`).
   - Loads Google Fonts via runtime `<link>` with system fallbacks (`DD-06` / `LESSON-004`).
   - Mounts `StarfieldBackdrop` (pure CSS twinkling stars), `SiteHeader` (brand link + 432Hz Web Audio `AudioToggle`), and `RightChakraTabs` (1-click vertical shortcut rail on desktop, bottom rail on mobile).
2. **Cosmic Hero Route (`/` → `src/app/page.tsx` → `src/components/SacredHeroArt.tsx`)**:
   - Full-bleed viewport `cover` stage (`max(100vw, 238.222vh)` × `max(100vh, 41.978vw)`, `aspectRatio: 3671 / 1541`).
   - CPU-safe layered compositor pipeline: `CosmicNebulaBackdrop` (pure CSS drifting radial gradients), `sacred_geometry.webp`, breathing `silhouette.webp`, `gsap.quickTo` 2D mouse parallax, and `ChakraInteractiveOverlay` (7 rotating WebP mandalas with 850ms spin-dive routing).
3. **Statically Pre-Rendered Chakra Realms (`/section/[chakra]` → `src/app/section/[chakra]/page.tsx`)**:
   - Pre-renders all 7 valid slugs via `generateStaticParams()`, generates per-route metadata via `generateMetadata()`, and enforces HTTP 404 via `notFound()` (`src/app/not-found.tsx`, `src/app/error.tsx`).
   - Dispatches to `SectionRealmView.tsx` → 7 modular realm views in `src/components/realms/*` backed by `src/types/chakra.ts` and `src/data/portfolio.ts`.

```text
[Visitor Browser]
   └── RootLayout (src/app/layout.tsx)
        ├── StarfieldBackdrop (Server, Pure CSS)
        ├── SiteHeader + AudioToggle (Client, Web Audio 216Hz/432Hz)
        ├── RightChakraTabs (Client, 1-Click Orbit + 7 Realms)
        └── <main>
             ├── "/" (Server page.tsx -> Client SacredHeroArt.tsx)
             │    ├── CosmicNebulaBackdrop (Pure CSS drifting gradients)
             │    ├── sacred_geometry.webp + silhouette.webp (public/assets/hero/opt/)
             │    └── ChakraInteractiveOverlay (7 rotating WebP mandalas -> 850ms dive)
             └── "/section/[chakra]" (SSG Server page.tsx -> Client SectionRealmView.tsx)
                  ├── Invalid slug -> notFound() -> not-found.tsx (HTTP 404)
                  └── Valid slug -> Root | Sacral | Solar | Heart | Throat | ThirdEye | Crown
```

---

## 2. Component Boundaries & Modularity
- **`src/types/chakra.ts`**: Single canonical `CHAKRAS` registry (`ChakraId`, `ChakraConfig`, `ChakraRealmProps`, `getChakraById`, `isValidChakraId`).
- **`src/data/portfolio.ts`**: Static typed data store (`PROFILE`, `PROJECTS`, `EXPERIENCES`, `SKILLS`, `ACHIEVEMENTS`).
- **`src/config/site.ts`**: Centralized metadata constants and resilient `NEXT_PUBLIC_SITE_URL` URL parser (`getSiteUrl`).
- **`src/hooks/useClipboard.ts`**: Reusable clipboard copy state machine (`idle` / `copied` / `error`) with `execCommand` fallback and unmount timer cleanup.
- **`src/components/SacredHeroArt.tsx` & `ChakraInteractiveOverlay.tsx`**: Full-bleed cover viewport framing, GSAP boot/2D parallax, tooltips, keyboard triggers, and unmount-isolated navigation timer.
- **`src/components/SectionRealmView.tsx` & `src/components/realms/*`**: Framed chakra section layout and 7 isolated domain views.
- **`src/app/error.tsx` & `src/app/not-found.tsx`**: Digest-safe runtime recovery boundary and branded 404 screen.

---

## 3. Technology Stack & Key Libraries
- **Language / Runtime**: TypeScript `5.9.3` (`strict: true`) / Node.js `v24.13.0`
- **Framework**: Next.js `15.5.29` (App Router, Static Site Generation, React `19.3.1`)
- **Styling**: Tailwind CSS `3.4.19` + PostCSS + CSS `@keyframes`
- **Motion & Audio**: `motion/react` `12.43.0`, `gsap` `3.15.1`, Browser Web Audio API
- **Icons**: `lucide-react` `0.468.0` (`experimental.optimizePackageImports` enabled)
- **Assets**: Right-sized WebP assets (`public/assets/hero/opt/`, `918.4 KB`) + `public/resume.pdf` (`135.0 KB`) = `1,053.4 KB` total `public/` footprint
- **Security Headers**: Configured in `next.config.ts` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`)

---

## 4. Concurrency & Error Budgets
- **Isolation Strategy**: Pure static/client frontend with strictly local component state; zero shared mutable server state or database contention. All `setTimeout` and Web Audio resources (`navTimerRef`, `stopTimerRef`, `timerRef`, `AudioContext`) clean up deterministically on unmount.
- **CPU / iGPU Budget**: Zero WebGL fragment shaders, zero `filter: drop-shadow()` on rotating images, zero animated `blur-xl`, and full `@media (prefers-reduced-motion: reduce)` coverage across all continuous CSS animations.
- **Failure Recovery**: Blocked Web Audio surfaces `'unsupported'` UI state; blocked Clipboard surfaces `'error'` state; invalid URLs return HTTP 404; unexpected React errors render `error.tsx` without leaking stack traces.

---

## 5. Verification Strategy (Discovered Project Checks)
*All commands verified directly via CLI execution on 2026-12-08:*
- **Unit & Integrity Test Suite**: `npm test` (`node --test tests/*.test.mjs` — `8/8` passing).
- **Integration / E2E Test Suite**: `NOT CONFIGURED`.
- **Linter**: `npm run lint` (`eslint .` via `eslint.config.mjs` — `0` errors, `0` warnings).
- **Typechecker**: `npx tsc --noEmit` (`strict: true` — `0` errors).
- **Build / Packaging**: `npm run build` (`next build` — `11/11` static pages generated cleanly).
- **Runtime / Health Check**: `npm run start` probed over HTTP (`/` → `200` + 4 security headers, `/section/solar` → `200`, `/resume.pdf` → `200`, invalid `/section/*` → `404`).
- **Visual Inspection**: Browser inspection at `http://localhost:3000` (mandatory for all visual/animation/layout tasks per KSquare Rule 5).
- **Domain-Specific Checks**: Disk asset existence, skill-to-project slug cross-reference integrity, and markdown link resolution (`tests/portfolio.test.mjs`).
