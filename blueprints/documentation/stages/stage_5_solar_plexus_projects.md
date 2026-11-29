# Stage 5: Solar Plexus — The Project Pillar Carousel & MDX Engine

## 1. Goal & Deliverables
The site's center of gravity. Implement the Solar Plexus Chakra section (`/projects`), themed in gold (`#FFD23F`). Build the dynamic glowing 3D pillar carousel, the 60-second "At-a-Glance" summary block, and deep-dive MDX documentation pages (`/projects/[slug]`).

## 2. Technical Requirements
- **Theme Variables**:
  - Accent: Gold `#FFD23F`
  - Applied via `data-chakra="solar-plexus"`.
- **The Pillar Carousel Component**:
  - Headless Embla Carousel integration with natural momentum physics.
  - Glowing vertical monoliths/pillars arranged in horizontal sequence.
  - Active center pillar scales up (`1.05x`) with intensified glow; neighboring pillars recede with depth and slight blur.
  - Inputs supported: trackpad horizontal swipe, mouse wheel gestures, drag, and keyboard arrow keys (`ArrowLeft`, `ArrowRight`, `Enter` to open).
- **Project Detail Page Template (`/projects/[slug]`)**:
  - *Top "At-a-Glance" Block*:
    - 1-sentence problem & 1-sentence solution.
    - Role, year, and production status.
    - 3 highlight outcomes (What it does, what is hard, what Karan is proud of).
    - Technology stack tags.
    - Direct action buttons: Live URL, GitHub Repo, Demo Video.
  - *Deep Technical Documentation*:
    - Sticky side Table of Contents tracking active scroll headers.
    - MDX rendering for architecture diagrams, data flows, and code snippets.
    - Cold-start notice for free-tier deployments.
- **Initial Seed Projects**:
  1. *Prompt Shield*: Adversarial prompt injection defense & safety evaluation framework.
  2. *Emagine*: Creative generative canvas & multimodal interaction workbench.
  3. *3D Model Evaluation Leaderboard*: Benchmarking harness for spatial & generative 3D meshes.
  4. *GOTGIT*: Distributed Git visualization & interactive commit graph analysis engine.

## 3. Verification Criteria
1. Carousel responds smoothly to drag, trackpad, and keyboard arrows.
2. Build-time Zod schema enforces all required fields across all 4 seed projects.
3. "At-a-Glance" block conveys complete project context in under 60 seconds of reading.
4. Syntax highlighting and sticky Table of Contents operate cleanly on project detail pages.
