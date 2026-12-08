# Project Status & Working Memory
**Last Updated**: 2026-12-07 | **Commit Reference**: `d6b3fa2` (+ uncommitted working tree: Full Engineering Audit, Refactoring, SSG, Tests & Docs)
**Project Stage**: `production-candidate` (**v1.0 Audited, Refactored, Statically Pre-Rendered & Documented**)
**Project Type**: Creative Engineering Portfolio (Laptop-First Interactive Next.js Web Application)
**Primary Objective**: Deliver an immersive, CPU-safe cosmic chakra hero paired with a persistent right-side vertical 7-chakra shortcut bar and 7 statically pre-rendered (SSG) portfolio realms backed by real resume and GitHub project data.
**Target Scale**: Single-user developer environment / High-performance static web deployment on Vercel
**Inspection Limits**: None — full repository audited and verified.

## Operating Context & Constraints
- **Existing Architecture**: Static-first Next.js 15 App Router monolith (React 19, SSG `/` and all 7 `/section/[chakra]` routes, pure CSS compositor hero + 7 modular realm views + persistent `SiteHeader`, `StarfieldBackdrop`, `RightChakraTabs`).
- **Main Technologies**: TypeScript 5.9, Next.js 15.5.29, React 19.3, Tailwind CSS 3.4, Motion (`motion/react` 12.43), GSAP 3.15 (`quickTo` 2D parallax), native Web Audio API, `lucide-react` (with `optimizePackageImports`), Node built-in `node:test`.
- **Known Constraints**:
  - **No-GPU / CPU-Safe Rendering**: Zero WebGL shaders, zero `filter: drop-shadow()` on rotating images, zero animated `blur-xl`, zero `<feTurbulence>`, zero `preserve-3d` tilt (`LESSON-007`).
  - **Right-Sized WebP Assets**: Active hero uses `public/assests/hero/opt/` (`0.90 MB` disk / `10.61 MB` VRAM).
  - **Single Canonical Registry**: All 7 chakras live solely in `src/types/chakra.ts` (`CHAKRAS`, `getChakraById`, `isValidChakraId`).
  - **Security Headers**: Configured in `next.config.ts` (`nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`).
- **Non-Goals**: No backend API, database, fake email forms, or top-right Fast Lane dropdown.
- **Unresolved Dependencies**: ESLint CLI flat config (`NOT CONFIGURED`).
- **Known Limitations**:
  - Live browser visual/FPS verification is pending user check at `http://localhost:3000`.
  - ~36.1 MB of unused raw source PNGs remain in `public/assests/hero/` (outside `opt/`), root `My_resume.pdf` duplicates `public/resume.pdf`, and `clsx`/`tailwind-merge` remain unused in `package.json` pending user approval to prune before Vercel deploy.

## Blueprint & Documentation Index
- `blueprints/`: Working memory (`status.md`, `system_design.md`, `roadmap.md`, `scan_report.md`, `lessons.md`, `decisions/`).
- `docs/`: Full engineering suite (`PROJECT_AUDIT.md`, `ARCHITECTURE.md`, `architecture.mmd`, `architecture.svg`, `DESIGN_DECISIONS.md`, `DEVELOPMENT_LOG.md`, `ROADMAP.md`, `FINAL_ENGINEERING_REPORT.md`).

---

## Active Tasks & Definition of Done (DoD)
| Task | Specific Expected Outcome | Verification Method | Expected Observable Evidence | Status |
|---|---|---|---|---|
| Complete Audit, Refactoring & Docs | Produce audit, architecture docs + rendered SVG diagram, fix `ChakraInteractiveOverlay` timer-cancellation bug, enable SSG + 404/error boundaries, add reduced-motion/a11y/keyboard guards, `useClipboard`, security headers, automated tests, and full `docs/` + `Readme.md`. | `npm test`, `npx tsc --noEmit`, `npm run build`, live HTTP/header probe | `npm test` 8/8 pass, `tsc` exit 0, `next build` 11/11 static pages (exit 0), live probe `/` 200 + 4 headers, `/section/solar` 200, `/resume.pdf` 200, invalid slug 404, 0 broken doc links. | Code Verified / Visual Pending |
| Pre-Deploy Asset & Lint Cleanup | Prune ~36.1 MB unused raw PNGs from `public/assests/hero/` + duplicate `My_resume.pdf`, remove unused `clsx`/`tailwind-merge`, configure ESLint flat config. | User approval + `npm run lint` + `npm run build` | Deployable `public/` < 1.5 MB, lint exit 0, build exit 0. | Awaiting User Approval |

---

## Recent Session Log (Context for New Chats)
*Retaining only the last 3 meaningful session entries per KSquare V2.*

- **2026-12-01 (Knotfolio v1 Complete — All 7 Realms)**: Parsed `My_resume.pdf` (`public/resume.pdf`), created `src/data/portfolio.ts` with Karan's real experience, achievements, skills, and 4 GitHub projects, and built all 7 realm views.
- **2026-12-01 (No-GPU Performance Overhaul & Right Chakra Shortcut Tabs)**: Replaced WebGL/drop-shadow/blur-xl/feTurbulence/preserve-3d with pure CSS compositor animations + WebP hero assets (`0.90 MB` disk / `10.61 MB` VRAM). Replaced Fast Lane dropdown with persistent `RightChakraTabs.tsx`.
- **2026-12-07 (Master Audit, Critical Bug Fix, Refactoring, SSG, Tests & Full Docs)**: Completed full codebase audit (`docs/PROJECT_AUDIT.md`), verified `docs/ARCHITECTURE.md` + `docs/architecture.mmd` + repaired `docs/architecture.svg`, fixed critical `ChakraInteractiveOverlay.tsx` navigation-timer cancellation bug, added `prefers-reduced-motion` starfield/ping guards, `SolarRealm` modifier-key guard, `AudioToggle` `ctx.resume()` + `aria-label`, `RightChakraTabs` `aria-current`, shared `ChakraRealmProps`, server-compatible pure-CSS backdrops, and full documentation (`DESIGN_DECISIONS.md`, `DEVELOPMENT_LOG.md`, `ROADMAP.md`, `FINAL_ENGINEERING_REPORT.md`, `Readme.md`). Verified `npm test` (8/8 pass), `npx tsc --noEmit` (exit 0), `npm run build` (11/11 static pages, exit 0), and live production HTTP/security-header probe (`/` 200 + 4 headers, `/section/solar` 200, `/resume.pdf` 200, `/section/does-not-exist` 404).
