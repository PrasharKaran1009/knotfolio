# Knotfolio — Complete Codebase Audit

**Audit Date**: 2026-12-07  
**Repository Branch**: `main` (`HEAD` `d6b3fa2` + active uncommitted working tree preserved)  
**Audit Scope**: Full recursive repository scan (every file in `src/`, `tests/`, `docs/`, `blueprints/`, `public/`, and root configs; excluding `.git/`, `node_modules/`, `.next/`). Every finding below is verified directly against source files, installed packages, and command execution.

---

## 1. Project Overview

**Knotfolio** (`knotfolio@2.0.0`) is a personal creative and systems engineering portfolio for **Karan Prashar (aka Knot)**. It pairs a full-bleed cosmic hero landing page (`/`) featuring 7 interactive rotating chakra mandalas with 7 themed portfolio sections (`/section/[chakra]`) covering identity, skills, 4 flagship GitHub projects, work experience, competitive achievements, an inline PDF resume viewer, and direct contact channels.

---

## 2. Actual Technology Stack (Verified from `package.json`, `node_modules/`, and `src/`)

| Layer | Technology | Manifest (`package.json`) | Installed Version | Evidence / Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `^15.1.0` | `15.5.29` | `src/app/`, `next.config.ts` |
| **UI Library** | React / React DOM | `^19.0.0` | `19.3.1` | Server & Client Components |
| **Language** | TypeScript (`strict: true`) | `^5.7.2` | `5.9.3` | `tsconfig.json`, all `.ts`/`.tsx` |
| **Styling** | Tailwind CSS + PostCSS + Autoprefixer | `^3.4.16` | `3.4.19` | `tailwind.config.ts`, `src/app/globals.css` |
| **Animation** | `motion` (`motion/react`), `gsap`, CSS `@keyframes` | `^12.4.2` / `^3.12.5` | `12.43.0` / `3.15.1` | `ChakraInteractiveOverlay.tsx`, `SacredHeroArt.tsx`, `realms/*`, `globals.css` |
| **Icons** | `lucide-react` | `^0.468.0` | `0.468.0` | Optimized via `experimental.optimizePackageImports` |
| **Audio** | Browser Web Audio API | Native | Native | `src/components/AudioToggle.tsx` (`216Hz` + `432Hz` sine drone) |
| **Testing** | Node.js built-in test runner (`node --test`) | Native | Node `v24.13.0` | `tests/portfolio.test.mjs` (`npm test`) |
| **Unused Deps** | `clsx`, `tailwind-merge` | `^2.1.1` / `^2.5.5` | `2.1.1` / `2.6.2` | Zero imports across `src/` |
| **Backend / DB / Auth** | None | — | — | Pure static-first frontend application |

---

## 3. Framework & Runtime Versions

- **Node.js**: `v24.13.0`
- **npm**: `11.6.2`
- **Next.js**: `15.5.29`
- **React / React DOM**: `19.3.1`
- **TypeScript**: `5.9.3`

---

## 4. Repository Structure (Observed During Full Scan)

```text
Knotfolio/
├── .env.example                      # Optional public metadata URL config (no secrets required)
├── .gitignore                        # Ignores build/env/ksquare/ks.txt (contained duplicate tsconfig.tsbuildinfo)
├── AGENTS.md                         # Repository AI governance rules
├── My_resume.pdf                     # Untracked root copy of resume (duplicates public/resume.pdf)
├── Readme.md                         # Root project documentation
├── blueprints/                       # KSquare V2 engineering blueprints, ADRs, lessons, roadmap
├── docs/                             # Engineering audit, architecture, diagrams & reports
├── ksquare/                          # Gitignored KSquare V2 engineering framework
├── next.config.ts                    # optimizePackageImports + HTTP security headers
├── package.json                      # Scripts (dev, build, start, lint, test) & dependencies
├── postcss.config.mjs                # Tailwind + Autoprefixer PostCSS pipeline
├── public/
│   ├── resume.pdf                    # Served CV (135.0 KB)
│   └── assests/hero/                 # Directory spelling typo ("assests")
│       ├── opt/                      # Active optimized WebP assets (~918.4 KB / 0.90 MB total)
│       ├── chakras/                  # 7 unused raw PNG originals (~12.3 MB)
│       └── *.png                     # 7 unused raw/intermediate PNGs (~23.8 MB)
├── src/
│   ├── app/
│   │   ├── error.tsx                 # Client React Error Boundary (digest-safe recovery UI)
│   │   ├── globals.css               # Tailwind layers + pure CSS compositor keyframes
│   │   ├── layout.tsx                # Root Server Layout (Google Fonts, Starfield, Header, Tabs)
│   │   ├── not-found.tsx             # Branded 404 page
│   │   ├── page.tsx                  # Server Component entry route rendering SacredHeroArt
│   │   └── section/[chakra]/page.tsx # SSG Server Route (generateStaticParams, generateMetadata, notFound)
│   ├── components/
│   │   ├── AudioToggle.tsx           # Web Audio 432Hz harmonic soundscape toggle
│   │   ├── ChakraInteractiveOverlay.tsx # 7 rotating mandalas, tooltips, keyboard & click-dive
│   │   ├── CosmicNebulaBackdrop.tsx  # Pure CSS multi-plane drifting nebula
│   │   ├── RightChakraTabs.tsx       # Persistent right-side vertical (desktop) / bottom (mobile) shortcuts
│   │   ├── SacredHeroArt.tsx         # Full-bleed cover viewport stage + GSAP boot & 2D parallax
│   │   ├── SectionRealmView.tsx      # Client dispatcher & framed shell for all 7 chakra realms
│   │   ├── SiteHeader.tsx            # Minimal brand link + AudioToggle header
│   │   ├── StarfieldBackdrop.tsx     # Pure CSS deterministic twinkling starfield
│   │   └── realms/                   # 7 domain views (Root, Sacral, Solar, Heart, Throat, ThirdEye, Crown)
│   ├── config/site.ts                # Site metadata constants & safe NEXT_PUBLIC_SITE_URL resolver
│   ├── data/portfolio.ts             # Canonical typed portfolio records (409 lines)
│   ├── hooks/useClipboard.ts         # Clipboard hook with execCommand fallback & error status
│   └── types/chakra.ts               # Canonical CHAKRAS registry & lookup helpers
├── tailwind.config.ts                # Cosmic & 7-chakra color palette + font families
├── tests/portfolio.test.mjs          # Zero-dependency Node integrity & asset tests
└── tsconfig.json                     # Strict TypeScript config with @/* path alias
```

---

## 5. Current Architecture

A **component-based, static-first Next.js 15 App Router frontend application** with zero API routes, zero backend persistence, and zero external runtime secrets:

- **Global Shell (`src/app/layout.tsx`)**: Renders persistent `StarfieldBackdrop`, `SiteHeader`, and `RightChakraTabs` around `<main>`.
- **Hero Stage (`/` → `src/app/page.tsx` → `SacredHeroArt.tsx`)**: Full-bleed `cover` stage (`max(100vw, 238.222vh)` × `max(100vh, 41.978vw)`) with pure CSS drifting clouds, right-sized WebP layers (`0.90 MB` total), GSAP `quickTo` 2D parallax, and 7 rotating interactive mandalas (`ChakraInteractiveOverlay.tsx`).
- **Pre-Rendered Realms (`/section/[chakra]`)**: Statically generated at build time (`generateStaticParams`) with per-route SEO metadata (`generateMetadata`) and explicit `notFound()` handling for invalid slugs, rendering `SectionRealmView.tsx` → `src/components/realms/*`.

---

## 6. Major Modules & Responsibilities

- **`src/types/chakra.ts`**: Single canonical registry (`CHAKRAS`) defining IDs, Sanskrit names, hero coordinates, colors, routes, WebP assets, and helpers (`getChakraById`, `isValidChakraId`).
- **`src/data/portfolio.ts`**: Typed static content store for `PROFILE`, `PROJECTS` (4 flagship GitHub repos), `EXPERIENCES`, `SKILLS` (23 skills mapped to proof-of-work slugs), and `ACHIEVEMENTS` (6 honors).
- **`src/config/site.ts`**: Centralized site title, description, author, and resilient URL parser (`getSiteUrl()`).
- **`src/hooks/useClipboard.ts`**: Reusable copy hook with `navigator.clipboard` primary path, `document.execCommand('copy')` fallback, timer cleanup, and explicit `'copied' | 'error'` state.
- **`src/components/SacredHeroArt.tsx` & `ChakraInteractiveOverlay.tsx`**: Interactive cosmic hero viewport framing, GSAP boot/parallax, hover tooltips, keyboard access, and spin-dive transition.
- **`src/components/SectionRealmView.tsx` & `src/components/realms/*`**: Framed chakra section layout and 7 isolated portfolio views.

---

## 7. Data Flow

1. **Static Unidirectional Flow**: `src/types/chakra.ts`, `src/data/portfolio.ts`, and `src/config/site.ts` flow strictly downward into Server Components and Client Components.
2. **Hero Dive Flow**: User clicks/activates a mandala in `ChakraInteractiveOverlay` → `activeChakra` triggers Motion zoom/spin + radial portal wash → navigates via `router.push('/section/<id>')` after 850ms (`Escape` skips immediately; `prefers-reduced-motion` routes immediately).
3. **Instant Shortcut Flow**: Clicking any item in `RightChakraTabs` navigates immediately via Next.js `<Link>` with zero transition delay.
4. **Cross-Realm Deep Link**: Selecting a project inside `SacralRealm` navigates to `/section/solar?project=<slug>`, which `SolarRealm` reads via `useSearchParams()` inside a `<Suspense>` boundary.

---

## 8. API & Database Architecture

**Not applicable.** No `src/app/api/` routes, Server Actions, databases, or authenticated endpoints exist. All external interactions are static outbound links (`rel="noopener noreferrer"`), Google Fonts CSS `<link>`, same-origin `/resume.pdf`, and browser `mailto:` / `tel:` protocol URIs.

---

## 9. Existing Features

- CPU-safe cosmic hero stage using optimized WebP assets (`918.4 KB` total) and pure CSS compositor animations.
- Persistent right-side vertical shortcut bar (`RightChakraTabs`, responsive bottom bar on mobile).
- 7 statically pre-rendered chakra realms with verified resume and GitHub project data.
- Interactive skill-to-proof filter (`SacralRealm`), 4-pillar project viewer with URL query sync and keyboard arrows (`SolarRealm`), inline PDF resume preview (`ThirdEyeRealm`), and copyable contacts + `mailto:` draft composer (`CrownRealm`).
- Native 432Hz Web Audio soundscape toggle (`AudioToggle`).
- Baseline HTTP security headers (`next.config.ts`), custom `404` (`not-found.tsx`), and React Error Boundary (`error.tsx`).

---

## 10. Incomplete Features & Missing Deliverables (Found at Scan Time)

- `docs/DESIGN_DECISIONS.md`, `docs/DEVELOPMENT_LOG.md`, `docs/ROADMAP.md`, and `docs/FINAL_ENGINEERING_REPORT.md` were referenced in `Readme.md` but did not exist on disk.
- ESLint CLI is not configured (`npm run lint` runs deprecated `next lint` without an ESLint config).
- Automated visual/E2E browser tests are not configured.
- No custom OpenGraph preview image (`opengraph-image`) is defined beyond text metadata.

---

## 11–16. Classified Engineering Findings

### Baseline Findings (Already Resolved in Working Tree Prior to Final Pass)

| Severity | Category | Affected File(s) | Original Defect (Resolved) |
| :--- | :--- | :--- | :--- |
| **High** | Data Duplication | `src/types/chakra.ts`, `src/components/ChakraInteractiveOverlay.tsx` | Duplicated `CHAKRAS` & `CHAKRA_NODES` registries — consolidated into `src/types/chakra.ts`. |
| **High** | Routing / Error Handling | `src/app/section/[chakra]/page.tsx`, `src/app/` | Invalid slugs fell back to `CHAKRAS[0]` with HTTP 200; no `error.tsx` or `not-found.tsx` — upgraded to SSG Server Component with `notFound()` + boundaries. |
| **Medium** | Duplication & Silent Errors | `CrownRealm.tsx`, `ThirdEyeRealm.tsx`, `AudioToggle.tsx` | Duplicated clipboard copy logic with silent catch blocks — extracted `src/hooks/useClipboard.ts` and added `unsupported` audio state. |
| **Medium** | Security Headers | `next.config.ts` | Missing baseline HTTP security headers — added `X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`. |
| **Medium** | Naming Consistency | `TwoLanesHeader`, `CosmicDeepSpaceCanvas`, `StarfieldCanvas` | Legacy filenames did not match implementation — renamed to `SiteHeader`, `CosmicNebulaBackdrop`, `StarfieldBackdrop`. |

### Active Findings Discovered During This Complete Scan

| Severity | Category | Affected File(s) | Evidence & Impact |
| :--- | :--- | :--- | :--- |
| **Critical** | Runtime Navigation Bug | `src/components/ChakraInteractiveOverlay.tsx:19-56` | `handleSelect` sets `activeChakra` and schedules `navTimerRef.current = setTimeout(...)`. Because `activeChakra` is in the `useEffect` dependency array (`[activeChakra, router]`) AND that same effect's cleanup clears `navTimerRef.current`, React immediately cancels the 850ms navigation timer on the very next render! Clicking a chakra zooms and freezes on the portal wash forever unless the user presses `Escape` or has `prefers-reduced-motion` enabled. |
| **Medium** | Accessibility / Motion | `src/components/StarfieldBackdrop.tsx:42`, `src/app/globals.css:111-119`, `src/components/realms/CrownRealm.tsx:66` | `StarfieldBackdrop` applies `star-twinkle` as an inline `style` animation, bypassing `@media (prefers-reduced-motion: reduce)` in `globals.css`. `CrownRealm`'s `animate-ping` dot also lacks `motion-reduce:animate-none`. |
| **Medium** | Browser UX / Input Handling | `src/components/realms/SolarRealm.tsx:26-36` | Global `keydown` listener for `ArrowLeft`/`ArrowRight` does not ignore modifier keys (`Alt+ArrowLeft` / `Cmd+[` browser back/forward) or focused form controls, risking hijacked browser navigation shortcuts. |
| **Medium** | Audio Error Handling & A11y | `src/components/AudioToggle.tsx:40-90,112-141` | `AudioContext` never calls `ctx.resume()` when suspended by strict browser autoplay policies, does not null oscillator/gain refs on stop, and omits an explicit `aria-label` when the button label is hidden below `sm:` breakpoint. |
| **Medium** | Diagram & Doc Drift | `docs/architecture.svg:88`, `Readme.md:62-66` | `docs/architecture.svg` referenced a non-existent component `ChakraRealmShell` instead of `SectionRealmView`. `Readme.md` linked to 4 docs (`DESIGN_DECISIONS.md`, `DEVELOPMENT_LOG.md`, `ROADMAP.md`, `FINAL_ENGINEERING_REPORT.md`) that had not yet been created. |
| **Medium** | Asset Hygiene (Approval-Gated) | `public/assests/hero/*.png`, `public/assests/hero/chakras/*.png`, `My_resume.pdf` | 14 unused raw PNGs (~36.1 MB) remain inside `public/assests/hero/` alongside the active `opt/` WebP files (`918.4 KB`), and root `My_resume.pdf` duplicates `public/resume.pdf`. Directory retains typo `assests`. *(Preserved pending explicit user approval.)* |
| **Medium** | Linting Gap (Approval-Gated) | `package.json:9` | `npm run lint` runs `next lint` without an ESLint config file, prompting interactively and failing in non-interactive shells. Fixing requires installing ESLint packages / creating `eslint.config.mjs`. |
| **Low** | Client Bundle / RSC Boundary | `src/components/StarfieldBackdrop.tsx:1`, `src/components/CosmicNebulaBackdrop.tsx:1` | Both pure-markup components declare `'use client'` despite using zero hooks, state, or browser APIs. |
| **Low** | Semantics & A11y | `src/components/SectionRealmView.tsx:133-140`, `src/components/RightChakraTabs.tsx:21-116` | "Return to Orbit" uses `<button onClick={() => router.push('/')}>` instead of `<Link href="/">`. `RightChakraTabs` omits `aria-current="page"` on active links and uses identical `aria-label` on both desktop and mobile `<nav>` landmarks. |
| **Low** | Duplicated Types & Hardcoded Data | `src/components/realms/*.tsx`, `src/components/realms/ThroatRealm.tsx:44-59,155` | All 7 realm components duplicate `interface Props { color: string; glowColor: string; }`. `ThroatRealm` hardcodes the KSquare GitHub URL and `3×`/`3×` podium counts instead of deriving them from `PROJECTS` and `ACHIEVEMENTS`. |
| **Low** | Repo / CSS Hygiene | `.gitignore:11-12`, `src/app/globals.css:19` | Duplicate `tsconfig.tsbuildinfo` line in `.gitignore`; `globals.css` references undefined `--font-sans` CSS variable on `html, body`. |
| **Low** | Unused Dependencies (Approval-Gated) | `package.json:13,20` | `clsx` and `tailwind-merge` have 0 imports in `src/`. |
| **Informational** | Security & TODO Scan | Entire `src/` and `tests/` | Zero `TODO`/`FIXME`/`HACK` comments, zero hardcoded secrets, zero `dangerouslySetInnerHTML`, zero `eval()`, all external links use `rel="noopener noreferrer"`. |

---

## 17. Prioritised Improvement Plan

### Priority 1 — Immediate Safe Fixes & Refactorings (Executed Now)
1. **Fix Critical Navigation Freeze Bug** in `src/components/ChakraInteractiveOverlay.tsx`: decouple unmount timer cleanup from the `Escape`-key listener effect so clicking any chakra reliably navigates after the 850ms spin-dive.
2. **Fix Accessibility, Motion & Keyboard Edge Cases**:
   - Wire `.animate-star-twinkle` into `globals.css` with `@media (prefers-reduced-motion: reduce)` and add `motion-reduce:animate-none` to `CrownRealm`'s status ping.
   - Guard `SolarRealm` arrow-key listener against modifier keys and editable inputs.
   - Add `ctx.resume()`, clean ref resets, and explicit `aria-label` in `AudioToggle.tsx`.
   - Switch `SectionRealmView` "Return to Orbit" to `<Link href="/">`; add `aria-current="page"` and distinct landmark labels in `RightChakraTabs.tsx`.
3. **Code Cleanliness & Single Source of Truth**:
   - Remove unnecessary `'use client'` from `StarfieldBackdrop.tsx` and `CosmicNebulaBackdrop.tsx`.
   - Export shared `ChakraRealmProps` from `src/types/chakra.ts` and reuse across all 7 realms.
   - Derive KSquare URL and podium counts dynamically from `PROJECTS` and `ACHIEVEMENTS` in `ThroatRealm.tsx`.
   - Add non-blocking confirmation feedback on `CrownRealm` `mailto:` launch.
   - Define `--font-sans` in `globals.css` and remove duplicate `.gitignore` line.
4. **Diagram, Docs & Regression Tests**:
   - Fix `ChakraRealmShell` → `SectionRealmView` in `docs/architecture.svg` and verify `docs/architecture.mmd`.
   - Author missing `docs/DESIGN_DECISIONS.md`, `docs/DEVELOPMENT_LOG.md`, `docs/ROADMAP.md`, and `docs/FINAL_ENGINEERING_REPORT.md`.
   - Expand `tests/portfolio.test.mjs` with regression tests covering the timer-bug fix, realm dispatch completeness, reduced-motion CSS, and documentation integrity.

### Priority 2 — Requires Explicit Human Approval (Preserved Untouched)
1. Move or delete ~36.1 MB of unused raw PNGs in `public/assests/hero/` and duplicate root `My_resume.pdf`.
2. Coordinate renaming `public/assests/` → `public/assets/`.
3. Uninstall unused `clsx` and `tailwind-merge` dependencies and regenerate `package-lock.json`.
4. Install ESLint flat-config packages and configure `eslint.config.mjs`.
