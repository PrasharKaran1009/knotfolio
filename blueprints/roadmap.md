# Project Roadmap & Stage Triggers: Knotfolio v2.0

Knotfolio progresses through sequential, observable stages. Complexity (such as MDX engines, CMS integrations, or automated E2E harnesses) is added **only** when an explicit observable upgrade trigger is reached.

---

## Stage 0: Foundations & Architecture Engine (Completed)
**Scale Target**: Local single-user developer environment & baseline design system
**Stage Exit Criteria**: Next.js 15 App Router + TypeScript strict mode + Tailwind theme tokens configured; persistent `TwoLanesHeader` (Experience + Fast Lane) rendered; Web Audio 432Hz toggle operational; offline-safe fonts and clean production build.
- [x] Task 0.1: Initialize Next.js 15 with TypeScript strict mode and Tailwind CSS (`package.json`, `tailwind.config.ts`).
- [x] Task 0.2: Configure Cosmic/Chakra color tokens and typography (`Fraunces`, `Space Grotesk`, `JetBrains Mono` via `<link>` in `src/app/layout.tsx`).
- [x] Task 0.3: Build persistent `TwoLanesHeader` (`Experience` + `Fast Lane` dropdown) and `StarfieldCanvas`.
- [x] Task 0.4: Implement Web Audio 432Hz harmonic drone controller (`AudioToggle.tsx`).
- [x] Task 0.5: Configure `experimental.optimizePackageImports` for `lucide-react` & `motion/react` (`next.config.ts`).

---

## Stage 1: The Living Cosmic Hero & Seven Sacred Mandalas (Completed)
**Scale Target**: Laptop-first 16:9 / 16:10 / Ultrawide full-bleed viewport at 60fps
**Stage Exit Criteria**: Full-bleed viewport `cover` stage with zero black bars; living WebGL fBm deep-space nebula (`CosmicDeepSpaceCanvas`); clean transparent sacred geometry (`sacred_geometry_transparent.png`); centered mist silhouette (`silhouette.png`); all 7 transparent chakra mandala PNGs aligned, rotating, keyboard-accessible, and executing 3D spin-zoom click transitions into `/section/[chakra]`.
- [x] Task 1.1: Replace procedural SVG approximations with real transparent raster assets (`silhouette.png`, `sacred_geometry_transparent.png`, 7 chakra PNGs in `public/assests/hero/chakras/`).
- [x] Task 1.2: Implement full-bleed viewport `cover` geometry (`max(100vw, 238.222vh)` x `max(100vh, 41.978vw)`).
- [x] Task 1.3: Build GPU WebGL volumetric nebula shader (`CosmicDeepSpaceCanvas.tsx`) with eased mouse parallax.
- [x] Task 1.4: Integrate GSAP cinematic boot timeline and resize-safe 3D mouse perspective tilt (`SacredHeroArt.tsx`).
- [x] Task 1.5: Build `ChakraInteractiveOverlay.tsx` with idle rotation, hover tooltips, expanding resonance rings, and 3D forward camera-dive click transition.
- [x] Task 1.6: Purge 21 obsolete procedural SVG/mockup components from `src/components/`.
- [x] Task 1.7: Accessibility & polish hardening — keyboard `Enter`/`Space` activation, `Escape` transition skip, `prefers-reduced-motion` guards, decoupled GSAP tilt wrapper, and `AudioToggle` timeout race fix.

---

## Stage 2: v1 Complete — All 7 Chakra Realms & Real Portfolio Data (Code Complete — Pending User Visual QA)
**Scale Target**: Complete, deployable v1 portfolio ready for recruiters, founders, and Vercel production hosting
**Stage Exit Criteria**: Global scroll/selection fixed for inner pages; `My_resume.pdf` parsed and embedded; all 7 `/section/[chakra]` routes render real, accurate, high-signal portfolio data with working external links to Karan's GitHub (`PrasharKaran1009`) and 4 flagship repos.
- [x] Task 2.1: Fix global `overflow: hidden` and `user-select: none` in `src/app/globals.css` + update all GitHub URLs to `https://github.com/PrasharKaran1009`.
- [x] Task 2.2: Parse `My_resume.pdf`, copy it to `public/resume.pdf`, and create structured typed portfolio data module (`src/data/portfolio.ts`).
- [x] Task 2.3: **Root (`/section/root`)** — `RootRealm.tsx`: Identity ("Karan Prashar · aka Knot"), 3 core engineering tenets, and BPIT academic grounding.
- [x] Task 2.4: **Sacral (`/section/sacral`)** — `SacralRealm.tsx`: Interactive Skills Constellation with domain filters and click-to-proof links into projects & experience.
- [x] Task 2.5: **Solar Plexus (`/section/solar`)** — `SolarRealm.tsx`: 4 Flagship Project Pillars (`3D-Eval-Engine`, `Prompt Shield`, `Emagine`, `KSquare`) with metrics, architecture highlights, keyboard arrow navigation, live deployment links, and GitHub links.
- [x] Task 2.6: **Heart (`/section/heart`)** — `HeartRealm.tsx`: Outcome-driven Experience & Journey timeline (Appy Pie LLP AI Research Intern + BPIT B.Tech ECE).
- [x] Task 2.7: **Throat (`/section/throat`)** — `ThroatRealm.tsx`: 5× Hackathon Podium Wall, LOGICX Hardware Design 3rd Place (Team Lead), LeetCode (`Knot1009`), and KSquare open-source signal.
- [x] Task 2.8: **Third Eye (`/section/thirdeye`)** — `ThirdEyeRealm.tsx`: Resume Terminal with inline PDF viewer (`/resume.pdf#view=FitH`), one-click Download PDF, Open Full Tab, and Copy Email.
- [x] Task 2.9: **Crown (`/section/crown`)** — `CrownRealm.tsx`: Availability beacon, copyable email & phone, verified social links, and real `mailto:` transmission draft composer.

---

## Stage 3: Production Polish, Asset Hygiene & Verification Hardening (Next)
**Upgrade Trigger**: Triggered upon user visual confirmation of Stage 2 v1 chakra realms before public Vercel launch.
- [ ] Task 3.1: Remove `17.31 MB` of unused raw source PNGs from `public/assests/hero/` and convert active hero PNGs (`19.24 MB`) to optimized WebP.
- [ ] Task 3.2: Configure ESLint CLI (`eslint.config.mjs`) so `npm run lint` runs non-interactively in CI.
- [ ] Task 3.3: Multi-plane Z-space parallax enhancement & metallic specular glint (`mix-blend-mode: color-dodge`) on hero mandalas.
- [ ] Task 3.4: OpenGraph metadata, WCAG 2.2 contrast audit, and Vercel production deploy verification.

---

## Stage 4: Content Engine Scaling (Deferred)
**Upgrade Trigger**: Triggered **only when** portfolio project count exceeds 8 projects or requires long-form technical essays with interactive code blocks.
- [ ] Task 4.1: Migrate `src/data/portfolio.ts` project entries to `content/projects/<slug>/project.json` + `documentation.mdx` with build-time Zod schema validation.
