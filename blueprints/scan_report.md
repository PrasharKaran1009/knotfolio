# KSquare Scan Report
**Date**: 2026-12-01 | **Commit**: `d6b3fa2` (+ uncommitted working tree)
**Project Stage**: `prototype` | **Target Scale**: Single-user developer environment / Static web deployment on Vercel

## Automated Checks Output
- Test Suite: `NOT CONFIGURED` (no test script in `package.json`)
- Linter: `NOT CONFIGURED` (Command: `npm run lint` | Result: FAILED | Exit code: 1 | Output: `next lint` deprecated & prompted interactively because no ESLint config file exists)
- Typechecker: [Command: `npx tsc --noEmit` | Result: PASSED | Exit code: 0 | Output: 0 errors]
- Build: [Command: `npm run build` | Result: PASSED | Exit code: 0 | Output: Compiled successfully in 18.1s; `/` = 34.7 kB (177 kB First Load JS), `/section/[chakra]` = 2.85 kB (150 kB First Load JS)]
- Asset Audit: [Command: Python size scan of `public/assests/hero/` | Result: PASSED | Exit code: 0 | Output: 9 active PNGs = 19.24 MB; 5 unused PNGs = 17.31 MB]

## Verification Strategy & Integrity
- Core Leakage: None detected (`ksquare/` remains 100% project-agnostic across all 5 files: `KSQUARE.md`, `intake.md`, `review.md`, `scan.md`, `templates.md`).
- Test Integrity: Intact (`NOT CONFIGURED`; no tests deleted, weakened, or bypassed).
- Blueprint Sync: Upgraded from V1 to KSquare V2 schema (`status.md`, `system_design.md`, `roadmap.md`, `lessons.md`, `decisions/ADR-001`, `decisions/ADR-002`, `documentation/architecture.md`, `documentation/stages/stage_1_cosmic_hero.md`).

## Findings
| Observed (`file:line`) | Inferred Risk | Impact at Current Scale | What Would Confirm It |
|---|---|---|---|
| `src/app/globals.css:20-21` | `html, body` sets `overflow: hidden` and `user-select: none` globally | **High**: Blocks vertical scrolling and text copying on all `/section/[chakra]` inner pages once real content is added | Navigate to `/section/solar` with multi-card content and attempt to scroll or select text |
| `src/components/TwoLanesHeader.tsx:81` & `src/app/section/[chakra]/page.tsx:171` | Hardcoded generic `https://github.com` instead of `https://github.com/PrasharKaran1009` | **High**: Reviewers clicking GitHub in Fast Lane or section pages land on GitHub homepage instead of Karan's profile | Click GitHub link in Fast Lane dropdown or section footer |
| `src/components/SacredHeroArt.tsx:40-45` & `76` | GSAP animates `rotationX`/`rotationY` directly on `stageRef` which also carries Tailwind `-translate-x-1/2 -translate-y-1/2` | **Medium**: GSAP caches computed pixel translation on first `mousemove`, which can drift stage centering if the user resizes the window afterward | Move cursor on `/`, resize browser window significantly, inspect horizontal/vertical centering |
| `src/components/ChakraInteractiveOverlay.tsx:167-170` | Chakra `<div role="button" tabIndex={0}>` has `onClick` only (missing `onKeyDown` for `Enter`/`Space`), unguarded `setTimeout` (`line 139`), and no `prefers-reduced-motion` check | **Medium**: Keyboard-only users can focus a chakra node via `Tab` but cannot activate it with `Enter` or `Space` | Tab to a chakra node on `/` and press `Enter` |
| `src/components/AudioToggle.tsx:50-56` | `stopAudio` schedules an uncancelled `setTimeout(..., 800)` without a ref guard or `localStorage` persistence | **Low**: Rapidly clicking Mute then Unmute within 800ms can stop/close the newly created `AudioContext` | Click AudioToggle On -> Off -> On rapidly within < 800ms |
| `public/assests/hero/` (5 unused PNGs = `17.31 MB`; 9 active PNGs = `19.24 MB`) | Uncompressed raster PNGs (~19.24 MB loaded on `/`) and 17.31 MB of unused raw source PNGs inside `public/` | **Medium**: Bloats static Vercel deployment bundle and risks violating `< 2.0s` TTI constraint on slower networks | Open DevTools Network tab on `/` with Fast 3G throttling and inspect total image transfer size |
| `My_resume.pdf` (repo root) | Resume PDF sits at repository root rather than `public/` | **Medium**: Not yet publicly servable over HTTP for the Third Eye (`/section/thirdeye`) inline PDF viewer | Request `http://localhost:3000/resume.pdf` (returns 404 until copied to `public/`) |

STATUS: ISSUES OBSERVED

## Proposed Plan Adjustments (Requires User Approval)
- Execute **Stage 2 (v1 Complete)** in `blueprints/roadmap.md`: fix `globals.css:20-21` global scroll/selection lock, update GitHub links to `PrasharKaran1009`, parse and copy `My_resume.pdf` to `public/resume.pdf`, and build all 7 real chakra realms (including Karan's 4 flagship GitHub projects in Solar Plexus).
- Execute **Stage 1.7** polish fixes (keyboard `Enter`/`Space` on chakras, GSAP resize-safe wrapper decoupling, `AudioToggle` timeout guard).
- Defer WebP asset conversion, unused PNG cleanup (`17.31 MB`), and ESLint CLI setup to **Stage 3** before public Vercel launch.
