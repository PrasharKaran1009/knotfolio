# Knotfolio — Engineering Roadmap & Next Priorities

This roadmap tracks remaining engineering improvements ordered by impact and risk. Items requiring asset deletion, dependency changes, or external configuration are explicitly marked.

---

## Priority 1 — Pre-Deployment Hygiene (Requires Owner Approval)

1. **Move Unused Raw PNG Assets Out of `public/` (~36.1 MB deploy reduction)**
   - **Current State**: 14 unused raw/intermediate PNGs (`public/assests/hero/*.png` and `public/assests/hero/chakras/*.png`, totaling ~36.1 MB) sit inside `public/` alongside the active `opt/` WebP assets (`918.4 KB`).
   - **Action**: Archive them outside `public/` (e.g., `design-assets/` or local archive outside git) before deploying to Vercel so static deployments stay under ~1.2 MB.
   - **Also Clean**: Remove duplicate root `My_resume.pdf` (canonical served copy lives at `public/resume.pdf`).

2. **Configure Non-Interactive ESLint CLI (`eslint.config.mjs`)**
   - **Current State**: `npm run lint` invokes `next lint` without an ESLint config file, prompting interactively and exiting non-zero in CI/headless shells.
   - **Action**: Install `eslint` + `eslint-config-next`, create flat `eslint.config.mjs`, and update `package.json` `"lint"` script so `npm run lint` passes cleanly in CI.

3. **Remove Unused Dependencies (`clsx`, `tailwind-merge`)**
   - **Current State**: Listed in `package.json` with 0 references across `src/`.
   - **Action**: Run `npm uninstall clsx tailwind-merge` and commit the updated `package.json` and `package-lock.json`.

---

## Priority 2 — Quality, Branding & Verification Enhancements

4. **Coordinated Asset Directory Rename (`public/assests/` → `public/assets/`)**
   - **Current State**: Directory contains spelling typo `assests`.
   - **Action**: Perform a single atomic `git mv public/assests public/assets` and update references in `src/types/chakra.ts`, `src/components/SacredHeroArt.tsx`, `tests/portfolio.test.mjs`, and docs.

5. **OpenGraph & Social Preview Image**
   - **Current State**: `src/app/layout.tsx` configures OpenGraph text metadata (`title`, `description`, `siteName`) but no `opengraph-image.png` / Twitter card image.
   - **Action**: Add a static `src/app/opengraph-image.png` (1200×630) derived from the cosmic hero artwork for rich LinkedIn/GitHub/X link previews.

6. **Visual Browser & Accessibility Smoke Check**
   - **Action**: Verify rendered layout, 60fps CPU-only performance, keyboard Tab/Enter/Escape flows, inline PDF rendering, and WCAG 2.2 contrast ratios across 16:9 laptop (`1920×1080`), 16:10 (`1440×900`), and portrait mobile (`390×844`) viewports in a live browser.

7. **GitHub Actions CI Workflow**
   - **Action**: Add `.github/workflows/ci.yml` running `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm test`, and `npm run build` on pull requests and pushes to `main`.

---

## Priority 3 — Scale-Triggered Future Evolution (Deferred)

8. **Portrait Mobile Hero Adaptation**
   - **Trigger**: If mobile analytics show high mobile landing traffic needing direct hero mandala tapping (outer Solar/Heart mandalas sit near edges on very narrow 9:16 screens; currently covered by the bottom `RightChakraTabs` bar).

9. **MDX Project Case Studies & Schema Validation**
   - **Trigger**: Only when flagship projects exceed 8 entries or require long-form multi-section technical write-ups with syntax-highlighted code blocks.

10. **Normalize `Readme.md` Filename Casing (`README.md`)**
    - **Action**: On Windows, run a two-step `git mv Readme.md README_tmp.md && git mv README_tmp.md README.md` for standard casing consistency across Linux/macOS tools.
