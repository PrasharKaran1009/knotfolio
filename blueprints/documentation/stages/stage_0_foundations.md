# Stage 0: Foundations & Architecture Engine

## 1. Goal & Deliverables
Establish the bedrock of Knotfolio: clean Next.js 15+ App Router workspace, Tailwind CSS configuration with OKLCH Chakra tokens, persistent Fast Lane navigation (Header & Footer), and a lightweight Web Audio ambient sound manager.

## 2. Technical Requirements
- **Next.js App Router**: TypeScript, strictly configured `tsconfig.json`.
- **Typography Tokens**:
  - Spiritual/Display: `Fraunces` or `Cormorant Garamond` (high-contrast display serif).
  - Professional/Body: `Space Grotesk` or `Inter Tight` (clean grotesk).
  - Technological/Code: `JetBrains Mono` (labels, chips, metadata).
- **Color Engine**:
  - Deep cosmic indigo-black base `#07060F`.
  - Seven Chakra OKLCH CSS variables injected at the root level.
- **Fast Lane Header Component**:
  - Always visible on laptop viewports.
  - Links: Resume (direct download), Projects, Contact, GitHub.
  - Semantic HTML landmark `<header role="banner">`.
- **Audio Engine Controller**:
  - Web Audio API pure harmonic oscillator/frequency synth or ambient audio controller.
  - Persistent state in `localStorage` (`knotfolio_audio_enabled: false` by default).
  - Accessible toggle button in corner with visual soundwave/speaker indicator.

## 3. Verification Criteria
1. `npm run build` or `pnpm build` executes with zero type errors.
2. Fast Lane navigation is rendered and clickable.
3. Audio toggle switches states cleanly without blocking the browser event loop.
4. Color tokens render correctly with zero CSS flash.
