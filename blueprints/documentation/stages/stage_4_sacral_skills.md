# Stage 4: Sacral Chakra — Skills Constellation

## 1. Goal & Deliverables
Implement the Sacral Chakra section (`/skills`), themed in radiant amber-orange (`#FF8A3D`). Build an interactive, node-based skills constellation or radial map rather than a generic badge wall, connecting skills to the actual projects where they were exercised.

## 2. Technical Requirements
- **Theme Variables**:
  - Accent: Amber-Orange `#FF8A3D`
  - Applied via `data-chakra="sacral"`.
- **Interactive Skills Constellation**:
  - Grouped into 4 core clusters:
    1. *Frontend & Creative Interaction* (Next.js, TypeScript, Motion/GSAP, WebGL/Canvas, Tailwind).
    2. *Backend & Distributed Systems* (Node.js, Python, PostgreSQL, REST/GraphQL, Docker).
    3. *AI/ML & Intelligent Agents* (LangChain, PyTorch, RAG Pipelines, Tool Calling, Agent Protocols).
    4. *Systems Engineering & Performance* (Linux, Git, C/C++ interop, CI/CD, Profiling).
- **Interactive Connectivity**:
  - Hovering a skill node illuminates the cluster and highlights connecting lines.
  - Displays a micro-popover showing the exact projects where that skill was proven in code.
  - Clicking a skill links directly to the corresponding project in the Solar Plexus carousel.

## 3. Verification Criteria
1. Interactive SVG/Canvas node rendering with smooth 60fps cursor response.
2. Clicking a skill node routes directly to the relevant project in the registry.
3. Accessible HTML list fallback for screen readers.
