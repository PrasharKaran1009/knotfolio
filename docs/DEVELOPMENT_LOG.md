# Knotfolio — Engineering Development Log

Chronological log of significant architectural changes, bug fixes, refactorings, and verification milestones.

---

## 2026-12-07 — Complete Codebase Audit, Critical Bug Fix, Hardening & Documentation Pass

### Critical Bug Fix
- **`src/components/ChakraInteractiveOverlay.tsx`**: Fixed a React `useEffect` lifecycle bug where clicking a chakra mandala scheduled an 850ms `setTimeout` (`navTimerRef`) and updated `activeChakra`, causing the `[activeChakra, router]` effect cleanup to immediately cancel `navTimerRef` on re-render and freeze the hero on the portal wash unless `Escape` or `prefers-reduced-motion` was active. Separated unmount-only timer cleanup (`[]`) from the `Escape`-key listener effect.

### Accessibility, UX & Error Handling Improvements
- **`src/app/globals.css` & `src/components/StarfieldBackdrop.tsx`**: Defined `--font-sans` in `:root`, converted inline starfield animations to `.animate-star-twinkle` using CSS custom properties, and added `.animate-star-twinkle` to `@media (prefers-reduced-motion: reduce)`. Removed unnecessary `'use client'` from pure-markup `StarfieldBackdrop.tsx` and `CosmicNebulaBackdrop.tsx`.
- **`src/components/AudioToggle.tsx`**: Added `ctx.resume()` handling for suspended browser `AudioContext` states, cleared oscillator/gain refs on stop/failure, guarded `linearRampToValueAtTime`, and added an explicit `aria-label` for mobile screen readers.
- **`src/components/realms/SolarRealm.tsx`**: Guarded global `ArrowLeft`/`ArrowRight` `keydown` listener against modifier keys (`Ctrl`/`Meta`/`Alt`) and editable form elements so browser Back/Forward shortcuts are never hijacked.
- **`src/components/RightChakraTabs.tsx`**: Added `aria-current="page"` on active links and distinct landmark labels for desktop vs mobile `<nav>` bars.
- **`src/components/SectionRealmView.tsx`**: Replaced `router.push('/')` button with semantic `<Link href="/">` for "Return to Orbit" and removed unused `useRouter`.
- **`src/components/realms/CrownRealm.tsx`**: Added `motion-reduce:animate-none` to the live availability dot and non-blocking `role="status"` feedback after triggering `mailto:`.

### Code Deduplication & Hygiene
- **`src/types/chakra.ts` & `src/components/realms/*.tsx`**: Exported shared `ChakraRealmProps` from `src/types/chakra.ts` and replaced 7 duplicated `interface Props` declarations across all realm views.
- **`src/components/realms/ThroatRealm.tsx`**: Derived 2nd/3rd place podium counts dynamically from `ACHIEVEMENTS` and resolved the KSquare GitHub URL from `PROJECTS` instead of hardcoding.
- **`.gitignore`**: Removed duplicate `tsconfig.tsbuildinfo` entry.

### Architecture Diagrams, Documentation & Regression Tests
- **`docs/architecture.svg`**: Fixed stale label `ChakraRealmShell` → `SectionRealmView` and synced CV size (`135 KB`).
- **`Readme.md`**: Updated verified installed versions and asset notes.
- **`docs/PROJECT_AUDIT.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_DECISIONS.md`, `docs/DEVELOPMENT_LOG.md`, `docs/ROADMAP.md`, `docs/FINAL_ENGINEERING_REPORT.md`**: Completed full documentation suite.
- **`tests/portfolio.test.mjs`**: Expanded automated test suite with regression tests for the `ChakraInteractiveOverlay` timer-cleanup fix, 7-chakra realm dispatch completeness, `prefers-reduced-motion` CSS coverage, accessibility guards, and documentation/diagram integrity.

---

## Earlier Uncommitted Working Tree Milestones (Preserved)

- **SSG & Error Boundaries**: Converted `src/app/page.tsx` and `src/app/section/[chakra]/page.tsx` to Server Components with `generateStaticParams()`, `generateMetadata()`, and `notFound()`; added `src/app/error.tsx`, `src/app/not-found.tsx`, `src/components/SectionRealmView.tsx`, `src/config/site.ts`, `src/hooks/useClipboard.ts`, `.env.example`, and baseline HTTP security headers in `next.config.ts`.
- **Canonical Registry & Naming Alignment**: Consolidated `CHAKRAS` & `CHAKRA_NODES` into `src/types/chakra.ts`; renamed `TwoLanesHeader` → `SiteHeader`, `CosmicDeepSpaceCanvas` → `CosmicNebulaBackdrop`, and `StarfieldCanvas` → `StarfieldBackdrop`.
- **CPU-Safe Hero Overhaul & All 7 Realms (v1 Complete)**: Replaced WebGL/drop-shadow/preserve-3d hero with `0.90 MB` WebP assets + pure CSS compositor animations (`LESSON-007`), added persistent `RightChakraTabs.tsx`, parsed `My_resume.pdf` into `public/resume.pdf` + `src/data/portfolio.ts`, and implemented all 7 realm views.

---

## Git Commit History Baseline

- `d6b3fa2` — `docs: add project status and working memory blueprint`
- `06a8725` — `feat(hero): integrate 7 sacred chakra mandalas and full-bleed cosmic viewport`
- `17e1c50` — `feat: initialize Knotfolio v2.0 with sacred chakra mandalas and KSquare blueprints`
- `3013701` — `first commit`
