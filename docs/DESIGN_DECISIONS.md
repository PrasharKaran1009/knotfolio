# Knotfolio — Architecture & Engineering Design Decisions

This document records the key technical decisions shaping Knotfolio's current implementation, along with the observed constraints, trade-offs, and revisit triggers behind each choice.

---

## DD-01: Static-First Next.js App Router Monolith (Zero Backend / Zero Database)

- **Context**: Knotfolio presents structured developer portfolio content (bio, skills, 4 projects, experience, achievements, resume PDF, and direct contact links) for a single engineer.
- **Decision**: Keep the entire application as a static-first Next.js 15 App Router frontend (`generateStaticParams` for all 7 `/section/[chakra]` routes) backed by typed TypeScript modules (`src/types/chakra.ts`, `src/data/portfolio.ts`, `src/config/site.ts`), with zero API routes, zero backend database, and real browser `mailto:` dispatch on the Contact page.
- **Rationale**: Eliminates server infrastructure, secret management, cold-start latency, and fake form-submission endpoints while delivering instant static HTML and per-route SEO metadata.
- **Trade-offs**: Updating portfolio content requires a repository commit and redeploy rather than a runtime CMS dashboard.
- **Revisit Trigger**: Migrate project write-ups to `content/projects/<slug>/*.mdx` with schema validation only if project count exceeds 8 or long-form technical articles with rich code blocks are added.

---

## DD-02: CPU-Safe Pure-CSS Compositor Pipeline Over WebGL & Filter Effects

- **Context**: Early iterations ran a multi-octave WebGL fBm nebula shader alongside 7 rotating `1254×1254` PNGs (`69.57 MB` uncompressed VRAM), `filter: drop-shadow()`, animated `blur-xl`, `<feTurbulence>` noise, and 3D `preserve-3d` mouse tilt. On CPU-only / integrated-GPU laptops, this caused browser freezes (recorded in `blueprints/lessons.md` as `LESSON-007`).
- **Decision**:
  1. Resize and compress all active hero assets into `public/assests/hero/opt/` WebP files (`918.4 KB` total disk / `10.61 MB` VRAM).
  2. Replace WebGL and 60fps Canvas loops with pure CSS `@keyframes` (`CosmicNebulaBackdrop.tsx`, `StarfieldBackdrop.tsx`) and static CSS `radial-gradient` glows.
  3. Replace 3D perspective tilt with lightweight `gsap.quickTo` 2D parallax (`±14px` / `±10px`) gated by `prefers-reduced-motion`.
- **Rationale**: Compositor-thread `transform` and `opacity` animations run smoothly even without a discrete GPU and halt cleanly under `@media (prefers-reduced-motion: reduce)`.
- **Trade-offs**: Less procedural turbulence than a live GLSL fragment shader, in exchange for reliable 60fps rendering across everyday recruiter laptops.

---

## DD-03: Full-Bleed Viewport Cover Stage With Locked Percentage Anchors

- **Context**: The sacred geometry stage has native aspect ratio `3671 / 1541` (`2.3822`). Fitting with `object-contain` created black letterbox bars on 16:9 / 16:10 laptops, while JS resize recalculation caused layout shifts.
- **Decision**: Size the hero stage directly in CSS viewport units (`width: max(100vw, 238.222vh)`, `height: max(100vh, 41.978vw)`, `aspectRatio: 3671 / 1541`) inside a `fixed inset-0 overflow-hidden` wrapper (`SacredHeroArt.tsx`), and position the silhouette and all 7 chakras in stage percentages (`X ∈ [36.15%, 65.13%]`, `Y ∈ [15.18%, 66.45%]`).
- **Rationale**: Zero letterboxing on every aspect ratio, zero JS resize math, and permanent pixel-locked coordinate alignment.
- **Trade-offs**: Outer horizontal artwork crops symmetrically on narrower screens; portrait mobile visitors rely on `RightChakraTabs` (bottom horizontal rail) for direct access.

---

## DD-04: Persistent Right-Side Vertical 7-Chakra Shortcut Bar Over Top Dropdown

- **Context**: Recruiters and hiring managers need 1-click access to Projects or Resume without waiting for the 850ms hero spin-dive animation, but an earlier top-right dropdown obstructed the header and added click friction.
- **Decision**: Mount `RightChakraTabs.tsx` globally in `src/app/layout.tsx` as a slim vertical rail on desktop/tablet and a scrollable bottom bar on mobile, linking directly to `/` and all 7 `/section/[chakra]` routes via Next.js `<Link>`.
- **Rationale**: Preserves the immersive Hero Experience Lane on `/` while making every portfolio section 1 click away from any page.

---

## DD-05: Single Canonical Chakra Registry & Strict Invalid-Slug 404 Handling

- **Context**: Initially, chakra definitions were duplicated between `src/types/chakra.ts` and `src/components/ChakraInteractiveOverlay.tsx`, and unknown `/section/<slug>` paths silently rendered `CHAKRAS[0]` with HTTP 200.
- **Decision**: Consolidate all 7 chakras (IDs, labels, coordinates, spin directions/durations, colors, routes, WebP asset paths) plus `ChakraRealmProps`, `getChakraById()`, and `isValidChakraId()` into `src/types/chakra.ts`. Enforce `notFound()` in `src/app/section/[chakra]/page.tsx` paired with branded `src/app/not-found.tsx` and `src/app/error.tsx`.
- **Rationale**: Prevents silent configuration drift and guarantees proper HTTP 404 semantics for crawlers and broken links.

---

## DD-06: Runtime `<link>` Google Fonts With System Fallbacks Over `next/font/google`

- **Context**: `next/font/google` performs build-time network fetches to `fonts.googleapis.com`, causing `npm run build` to fail in offline or air-gapped CI/sandbox environments (`LESSON-004`).
- **Decision**: Load `Fraunces`, `Space Grotesk`, and `JetBrains Mono` via `<link rel="stylesheet">` in `src/app/layout.tsx` with explicit system font stacks in `tailwind.config.ts` and `globals.css`.
- **Rationale**: Guarantees 100% deterministic offline builds while still serving web typography in normal browsers.

---

## DD-07: Zero-Dependency Node Built-In Test Runner (`node --test`)

- **Context**: The repository had no test suite and runs in a lightweight frontend setup where adding Jest/Vitest/Playwright solely for data, asset, and architectural invariant verification would add unnecessary dependency weight.
- **Decision**: Use Node.js's built-in `node:test` and `node:assert/strict` (`npm test` → `node --test tests/*.test.mjs`) to verify chakra registry invariants, portfolio cross-references, disk asset presence, URL configuration parsing, reduced-motion CSS rules, security headers, and regression guards.
- **Rationale**: Fast (< 1s), zero external packages, zero lockfile churn, runs reliably offline.

---

## DD-08: Preserve Unoptimized Source PNGs & Unused Dependencies Pending Approval

- **Context**: `public/assests/hero/` retains 14 raw PNG source files (~36.1 MB), repo root holds `My_resume.pdf` (duplicate of `public/resume.pdf`), and `package.json` lists unused `clsx` and `tailwind-merge`.
- **Decision**: Do not delete tracked/untracked user binary source assets or mutate `package-lock.json` automatically during audit refactoring; document exact sizes and cleanup steps in `docs/ROADMAP.md` and `docs/FINAL_ENGINEERING_REPORT.md` for explicit owner approval.
