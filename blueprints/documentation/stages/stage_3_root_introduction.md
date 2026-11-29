# Stage 3: Root Chakra — Identity & Introduction

## 1. Goal & Deliverables
Implement the Root Chakra section (`/about` or `/intro`), themed in glowing crimson (`#FF3B4E`). Focus on a human, portrait-free, text-led layout introducing "Karan (aka Knot) / The Knot of Skills" and 3 core engineering principles, flanked by the persistent vertical Chakra Rail.

## 2. Technical Requirements
- **Theme Variables**:
  - Accent: Crimson `#FF3B4E`
  - Applied via `data-chakra="root"` custom properties.
- **Content Hierarchy**:
  - *Large Display Statement*: High-contrast serif headline ("The Knot of Skills / Unraveling complexity through systems engineering").
  - *Narrative Body*: 2–3 concise paragraphs defining Karan's background, philosophy, and what drives his technical focus.
  - *Core Principles Strip*: 3 minimal typographic blocks:
    1. Craftsmanship over Slop (Deliberate architecture, zero boilerplate).
    2. Motion with Intent (Atmosphere serves understanding).
    3. Resilience & Depth (Systems that withstand edge cases).
- **Persistent Chakra Rail Component**:
  - Slim vertical column pinned to the left edge across all interior section pages.
  - Seven glowing dots mirroring the spinal alignment, highlighting Root.
  - Clicking any other dot triggers the spin-expand-iris transition directly to that section.

## 3. Verification Criteria
1. Root page renders under 1 screen of laptop reading height.
2. Text contrast ratio exceeds 4.5:1 against the cosmic background.
3. Chakra Rail dot for Root is illuminated; clicking another dot navigates seamlessly.
