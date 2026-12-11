# Project Roadmap & Stage Triggers: Knotfolio

Knotfolio progresses through sequential, observable stages. Architectural complexity is added **only** when an explicit observable trigger is reached.

---

## Stage 1 & Stage 2: Static-First Portfolio Engine & Pre-Deploy Hardening (Completed Baseline)
**Scale Target**: Single-user developer environment & static Vercel deployment (`< 1.5 MB` `public/` bundle)
**Stage Exit Criteria**: All 7 portfolio realms populated with real resume & 4 GitHub project records; `public/` optimized to WebP (`1,053.4 KB` total); strict TypeScript (`0` errors), ESLint flat config (`0` warnings), automated integrity suite (`8/8` passing), security headers, and `11/11` SSG pages building cleanly.
- [x] Next.js 15 App Router + TypeScript strict mode + HTTP security headers (`next.config.ts`).
- [x] Typed portfolio content store (`src/data/portfolio.ts`) + served official CV (`public/resume.pdf`).
- [x] Optimized WebP assets (`public/assets/hero/opt/`) & removal of ~36.1 MB raw PNGs and unused packages (`clsx`, `tailwind-merge`).
- [x] ESLint flat config (`eslint.config.mjs`) + zero-dependency Node test suite (`tests/portfolio.test.mjs`).
- [x] Complete technical documentation & verified SVG/Mermaid diagrams (`docs/*`, `README.md`).

---

## Stage 3: Dark-Cinematic Obsidian Single-Page Scroll Redesign (`Proposed` — `ADR-003`)
**Upgrade Trigger**: User visual direction pivot (`2026-12-08`) replacing flashy multi-route purple cosmic UI with the `60-30-10` Obsidian (`#080808`), Warm Ivory (`#F3E8D5`), and Electric Orange (`#FF7A1A`) single-page scroll portfolio.

### Phase 3A: 5-Plane Living Hero Choreography & 7-Section Scroll Skeleton (Next — Upon Approval)
**Phase Exit Criteria**: Isolated high-res layers visually approved by user; 60fps CPU-safe Page 1 (Split Hero) → Page 2 (Centered/Zoomed Chakra Body Hub) scroll scrub with flowing multi-strand orange ribbons, shimmering dark water, distant mountain parallax, vector lotus/astrolabe, `(K)` scroll-to-top, Right 7-Dot Nav Rail, and 7 styled section shells (`01. Crown` → `07. Root`) passing `lint`, `tsc`, `test`, `build`, and live browser check.
- [ ] Task 3A.1: Extract/generate high-res isolated Meditating Figure WebP + Distant Obsidian Mountains WebP from centered concept artwork and obtain user visual sign-off.
- [ ] Task 3A.2: Configure `60-30-10` CSS tokens (`#080808`, `#F3E8D5`, `#FF7A1A`), `Manrope` + `JetBrains Mono` typography, and updated `01. Crown` → `07. Root` canonical chakra registry.
- [ ] Task 3A.3: Build the 5-plane living hero stage (vector lotus & orange astrolabe, mountain plane, figure + 7 spinal chakra hotspots, animated dark water reflections, and lightweight 2D `<canvas>` flowing orange contour ribbons paused offscreen via `IntersectionObserver`).
- [ ] Task 3A.4: Implement Page 1 → Page 2 scroll-scrubbed slide-to-center & zoom transition (`prefers-reduced-motion` safe), top-left `(K)` scroll-to-top button, and Right 7-Dot active scroll tracker rail.
- [ ] Task 3A.5: Scaffold clean styled section shells for `01. Crown` through `07. Root` on `/` + backward-compatible `/section/[chakra]` → `/#<id>` redirects + updated regression tests.

### Phase 3B: Reappointed 7-Chakra Section Content Development (Follows Phase 3A)
**Phase Exit Criteria**: All 7 sections populated with verified real facts (zero fabricated metrics), collapsible PDF viewer in `01. Crown`, and cross-linked Project Showcase (`02. Third Eye`) → Project Documentation (`03. Throat`).
- [ ] Task 3B.1: `01. Crown` — Introduction, core tech stack summary & collapsible Resume PDF viewer/download.
- [ ] Task 3B.2: `02. Third Eye` — Project Showcase cards (previews, stack, GitHub, live demos, deep-dive link).
- [ ] Task 3B.3: `03. Throat` — Tabbed Project Documentation (architecture, decisions, diagrams, challenges, outcomes for all 4 repos).
- [ ] Task 3B.4: `04. Heart` — Experience (Appy Pie LLP internship + Pine Training Academy real contributions).
- [ ] Task 3B.5: `05. Solar Plexus` — Achievements (5× hackathon podiums, LOGICX hardware design award, certifications).
- [ ] Task 3B.6: `06. Sacral` — Foundations & Education (BPIT B.Tech ECE, schooling, technical training).
- [ ] Task 3B.7: `07. Root` — Contact (copyable email/phone, GitHub, LinkedIn, LeetCode, direct `mailto:` form).

---

## Stage 4: Content Engine Scaling (Deferred)
**Upgrade Trigger**: Triggered **only when** flagship project count exceeds 8 repositories or requires multi-page standalone engineering essays.
- [ ] Task 4.1: Migrate project deep-dives from `src/data/portfolio.ts` into `content/projects/<slug>/*.mdx` with build-time schema validation.
