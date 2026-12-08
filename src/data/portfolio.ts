export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  githubUrl: string;
  liveUrl?: string;
  summary: string;
  metrics: { label: string; value: string }[];
  architectureHighlights: string[];
  technologies: string[];
}

export interface SkillNode {
  name: string;
  category: 'Languages' | 'Backend & Cloud' | 'AI & Evaluation' | 'Frontend & Tools' | 'CS Fundamentals';
  projects: string[]; // slugs referencing PROJECTS + 'appy-pie' | 'knotfolio'
  proofNote: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  keyMetrics: { label: string; value: string }[];
  technologies: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  placement: string;
  venue: string;
  date: string;
  category: 'Hackathon' | 'Hardware';
  description: string;
}

export const PROFILE = {
  name: 'Karan Prashar',
  alias: 'Knot',
  handle: 'PrasharKaran1009',
  leetcodeHandle: 'Knot1009',
  headline: 'Software Engineer | AI Evaluation & Backend Systems',
  location: 'New Delhi, India',
  email: 'karanprashar.1009@gmail.com',
  phone: '+91 9891643932',
  resumePath: '/resume.pdf',
  availability: 'Open for Software Engineering, Backend Systems & AI Evaluation Roles',
  links: {
    github: 'https://github.com/PrasharKaran1009',
    linkedin: 'https://www.linkedin.com/in/karan-prashar-3bba4a279',
    leetcode: 'https://leetcode.com/Knot1009',
  },
  education: {
    institution: 'Bhagwan Parshuram Institute of Technology (BPIT)',
    degree: 'Bachelor of Technology (B.Tech) in Electronics and Communication Engineering',
    period: 'Aug 2023 – Jul 2027',
    cgpa: '6.88',
    location: 'New Delhi, India',
  },
  originStory:
    'I go by "Knot" because modern engineering rarely lives inside a single silo. From writing dependency-free C++ steganography engines and Cloudflare Workers audio pipelines to designing 8-stage 3D AI evaluation harnesses and autonomous agent methodologies, I tie backend rigor, evaluation science, and creative interfaces into one cohesive system.',
  principles: [
    {
      number: '01',
      title: 'Observable Evidence Over Exit Code 0',
      description:
        'A green compiler does not mean a system works. Whether benchmarking 3D generators with Bradley–Terry/MCDA, fixing concurrent race conditions under load, or verifying rendered pixels, proof must be measurable.',
    },
    {
      number: '02',
      title: 'Systems-First Boundary Rigor',
      description:
        'Clean contracts prevent cascading failures. Native C++ exit codes map cleanly to typed FastAPI HTTP errors; PII masking intercepts secrets locally before a single token touches an external LLM.',
    },
    {
      number: '03',
      title: 'Zero-Slop Craftsmanship',
      description:
        'Never settle for fragile shortcuts or generic templates. Cut O(n²) evaluation bottlenecks down to O(n), eliminate database caps, and build interfaces with deliberate technical and visual intent.',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: '3d-eval-engine',
    title: '3D-Eval-Engine',
    subtitle: 'AI Evaluation & 3D Generator Ranking Pipeline',
    category: 'AI Evaluation · 3D Systems',
    year: '2026',
    githubUrl: 'https://github.com/PrasharKaran1009/3D-Eval-Engine',
    summary:
      'An 8-stage multimodal evaluation pipeline that ranks text-to-3D and image-to-3D generators by fusing blind human preference voting with automated mesh-quality telemetry.',
    metrics: [
      { label: 'Pipeline Architecture', value: '8 Stages' },
      { label: 'Complexity Reduction', value: 'O(n²) → O(n)' },
      { label: 'Scoring Math', value: 'Bradley–Terry + MCDA' },
    ],
    architectureHighlights: [
      'Built an 8-stage pipeline ranking text-to-3D and image-to-3D generators, pairing blind human voting with automated mesh-quality analysis.',
      'Fused Bradley–Terry / ELO rankings from blind votes with a non-compensatory geometric mean over mesh quality via MCDA to produce final scores.',
      'Cut evaluation from O(n²) pairwise jobs to O(n) using lazy scheduling and prompt-hash caching; shipped a Dockerized Three.js voting application.',
    ],
    technologies: ['Python', 'Three.js', 'Docker', 'Bradley–Terry/Elo', 'MCDA', 'TypeScript'],
  },
  {
    slug: 'prompt-shield',
    title: 'Prompt Shield',
    subtitle: 'Local PII/PHI/PCI & Secret Masking Layer for LLMs',
    category: 'Privacy & Security',
    year: '2026',
    githubUrl: 'https://github.com/PrasharKaran1009/prompt-shield',
    liveUrl: 'https://prompt-shield-yii6.vercel.app',
    summary:
      'A privacy firewall that intercepts sensitive identifiers and code credentials locally before prompts leave for external LLMs, then restores masked tokens seamlessly on return.',
    metrics: [
      { label: 'PII / PHI / PCI Patterns', value: '56 Rules' },
      { label: 'Code Secret Formats', value: '20+ Scanners' },
      { label: 'Browser Runtime', value: 'Chrome Extension' },
    ],
    architectureHighlights: [
      'Built a masking layer with 56 PII/PHI/PCI patterns over Microsoft Presidio and spaCy NER, swapping sensitive values for placeholders before reaching external LLMs and restoring them locally.',
      'Engineered a code-secret scanner detecting 20+ credential formats including AWS keys, Stripe tokens, GitHub tokens, JWTs, and PEM private key blocks.',
      'Shipped a Chrome extension applying the exact same local redaction and restoration pipeline directly inside ChatGPT.',
    ],
    technologies: ['Python', 'Presidio', 'spaCy', 'TypeScript', 'Chrome Extension', 'React'],
  },
  {
    slug: 'emagine',
    title: 'Emagine',
    subtitle: 'C++ Steganography Engine & Adaptive Image Enhancement',
    category: 'C++ & Python Systems Integration',
    year: '2026',
    githubUrl: 'https://github.com/PrasharKaran1009/Emagine',
    liveUrl: 'https://emagine-roan.vercel.app',
    summary:
      'A hybrid C++ and FastAPI imaging system pairing a dependency-free 2-layer LSB steganography core with content-adaptive denoising, sharpening, and graceful super-resolution fallbacks.',
    metrics: [
      { label: 'Stego Engine', value: 'Dependency-Free C++' },
      { label: 'IPC Contract', value: 'Raw-RGB Buffer' },
      { label: 'Upscale Chain', value: 'ESRGAN → ESPCN → Bicubic' },
    ],
    architectureHighlights: [
      'Wrote a dependency-free C++ steganography engine (2-layer LSB with magic-byte watermark and length header) driven from FastAPI over a raw-RGB buffer contract.',
      'Mapped native C++ exit codes and stderr streams directly into structured, typed HTTP errors for clean cross-language observability.',
      'Built a content-adaptive enhancement pipeline measuring brightness, noise, and Laplacian-variance sharpness to select per-image denoise/sharpen strength, with graceful Real-ESRGAN → ESPCN → bicubic upscaling degradation.',
    ],
    technologies: ['C++', 'Python', 'FastAPI', 'REST APIs', 'React', 'Tailwind CSS'],
  },
  {
    slug: 'ksquare',
    title: 'KSquare',
    subtitle: 'Portable AI Agent Engineering Intelligence Engine (V2)',
    category: 'Agentic Systems & Developer Tooling',
    year: '2026',
    githubUrl: 'https://github.com/PrasharKaran1009/Ksquare',
    summary:
      'A project-agnostic engineering methodology framework that governs AI coding agents with blind-spot lenses, proportionality tiers, Stop-or-Ask boundaries, independent read-only reviews, and anti-reward-hacking gates.',
    metrics: [
      { label: 'Engineering Lenses', value: '7 Dimensions' },
      { label: 'Core Operating Rules', value: '15 Safeguards' },
      { label: 'Review Protocol', value: 'Isolated 8-Point Audit' },
    ],
    architectureHighlights: [
      'Architected a portable governance engine (`KSquare: init`, `scan`, `review`) maintaining an auditable `blueprints/` specification directory with zero project-specific core leakage.',
      'Introduced Decision Intelligence & Process Proportionality (Low/Medium/High impact tiers + ADRs) alongside observable verification rules that reject "exit code 0" as sole proof.',
      'Built an independent read-only task review protocol (isolated subagent / standalone packet fallback) plus condition-keyed `lessons.md` learning and a strict human-gated Core Promotion Protocol.',
    ],
    technologies: ['Agentic Systems', 'Architecture Design', 'Markdown Specs', 'Git', 'Developer Tooling'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'appy-pie',
    company: 'Appy Pie LLP',
    role: 'AI Research Intern – Multimodal & Agentic Systems',
    period: 'Jun 2026 – Aug 2026',
    location: 'Noida, India',
    keyMetrics: [
      { label: 'API Surface Built', value: '40 REST Endpoints' },
      { label: 'Database Schema', value: '12 Tables' },
      { label: 'Playlist Scale Fix', value: '26 → 200+ Tracks' },
      { label: 'Streaming Spec', value: 'RFC 7233 Range' },
    ],
    highlights: [
      "Designed the test-case suite and evaluation methodology for Pixazo's 3D model leaderboard so competing generators could be scored on identical prompts and reference assets.",
      "Built VibeSnappy's audio-streaming module on Cloudflare Workers — 40 REST endpoints, 12 tables, an admin CMS, and a listener PWA.",
      'Fixed a race condition that returned 500s under concurrent load, and removed a database limit that capped playlists at 26 tracks — scaling capacity to 200+ tracks.',
      'Implemented RFC 7233 range-request streaming so listeners can seek cleanly inside long tracks, and locked unreleased audio behind signed, expiring links.',
      "Executed QA and security testing on the generator's output, wrote automated tests for uploads and rate limiting, and traced recurring bugs back to the shared template.",
    ],
    technologies: ['Cloudflare Workers', 'Hono', 'Drizzle ORM', 'TypeScript', 'REST APIs', 'Vitest', 'SQL'],
  },
];

export const SKILLS: SkillNode[] = [
  // Languages
  {
    name: 'Python',
    category: 'Languages',
    projects: ['3d-eval-engine', 'prompt-shield', 'emagine'],
    proofNote: 'Core runtime for 3D-Eval-Engine, Prompt Shield (Presidio/spaCy), and Emagine FastAPI orchestrator.',
  },
  {
    name: 'TypeScript',
    category: 'Languages',
    projects: ['3d-eval-engine', 'prompt-shield', 'appy-pie', 'knotfolio'],
    proofNote: 'Strict typed backends on Cloudflare Workers, Chrome extension masking, Three.js app, and Knotfolio.',
  },
  {
    name: 'C++',
    category: 'Languages',
    projects: ['emagine'],
    proofNote: 'Dependency-free 2-layer LSB steganography binary communicating over raw-RGB buffers.',
  },
  {
    name: 'SQL',
    category: 'Languages',
    projects: ['appy-pie'],
    proofNote: 'Designed and tuned 12-table relational schema powering VibeSnappy audio streaming.',
  },

  // Backend & Cloud
  {
    name: 'Cloudflare Workers',
    category: 'Backend & Cloud',
    projects: ['appy-pie'],
    proofNote: 'Shipped 40 REST endpoints with RFC 7233 range-request streaming and signed expiring audio links.',
  },
  {
    name: 'FastAPI',
    category: 'Backend & Cloud',
    projects: ['emagine', 'prompt-shield'],
    proofNote: 'Orchestrated native C++ imaging engine with typed HTTP error mapping over raw RGB buffers.',
  },
  {
    name: 'Hono',
    category: 'Backend & Cloud',
    projects: ['appy-pie'],
    proofNote: 'Edge HTTP routing and middleware for VibeSnappy APIs and rate-limiting paths.',
  },
  {
    name: 'REST APIs',
    category: 'Backend & Cloud',
    projects: ['appy-pie', 'emagine', 'prompt-shield'],
    proofNote: 'Designed 40+ production endpoints with upload validation, rate limiting, and RFC 7233 seeking.',
  },
  {
    name: 'Drizzle ORM',
    category: 'Backend & Cloud',
    projects: ['appy-pie'],
    proofNote: 'Type-safe database layer where playlist limits were lifted from 26 tracks to 200+.',
  },

  // AI & Evaluation
  {
    name: 'spaCy',
    category: 'AI & Evaluation',
    projects: ['prompt-shield'],
    proofNote: 'Local Named Entity Recognition backbone powering Prompt Shield PII redaction.',
  },
  {
    name: 'Presidio',
    category: 'AI & Evaluation',
    projects: ['prompt-shield'],
    proofNote: '56 PII/PHI/PCI detection and reversible placeholder masking rules before LLM calls.',
  },
  {
    name: 'MCDA',
    category: 'AI & Evaluation',
    projects: ['3d-eval-engine'],
    proofNote: 'Multi-Criteria Decision Analysis combining non-compensatory geometric mesh quality with human votes.',
  },
  {
    name: 'Bradley–Terry / Elo',
    category: 'AI & Evaluation',
    projects: ['3d-eval-engine', 'appy-pie'],
    proofNote: 'Statistical pairwise ranking engine for Pixazo 3D leaderboard and 3D-Eval-Engine.',
  },

  // Frontend & Tools
  {
    name: 'React / Next.js',
    category: 'Frontend & Tools',
    projects: ['emagine', 'prompt-shield', 'knotfolio'],
    proofNote: 'Interactive dashboards, Chrome extension UI, and Knotfolio dual-lane cosmic architecture.',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend & Tools',
    projects: ['emagine', 'prompt-shield', 'knotfolio'],
    proofNote: 'Design system styling with custom cosmic/chakra tokens and responsive layouts.',
  },
  {
    name: 'Three.js / WebGL',
    category: 'Frontend & Tools',
    projects: ['3d-eval-engine', 'knotfolio'],
    proofNote: 'Dockerized Three.js blind 3D voting app + custom GLSL fBm deep-space nebula shader.',
  },
  {
    name: 'Docker',
    category: 'Frontend & Tools',
    projects: ['3d-eval-engine'],
    proofNote: 'Containerized reproducible deployment for the 3D-Eval-Engine pipeline and voting UI.',
  },
  {
    name: 'Vitest',
    category: 'Frontend & Tools',
    projects: ['appy-pie'],
    proofNote: 'Automated test suites verifying upload handling, concurrency, and rate-limiting safety.',
  },
  {
    name: 'Git & Linux',
    category: 'Frontend & Tools',
    projects: ['ksquare', '3d-eval-engine', 'emagine', 'prompt-shield'],
    proofNote: 'Daily workflow, KSquare repository governance, native C++ builds, and container tooling.',
  },

  // CS Fundamentals
  {
    name: 'Data Structures & Algorithms',
    category: 'CS Fundamentals',
    projects: ['3d-eval-engine'],
    proofNote: 'Reduced pairwise 3D generator evaluation from O(n²) to O(n) via lazy scheduling & prompt-hash caching.',
  },
  {
    name: 'Operating Systems & Concurrency',
    category: 'CS Fundamentals',
    projects: ['appy-pie', 'emagine'],
    proofNote: 'Resolved concurrent 500 race conditions in Workers and managed C++ subprocess raw-RGB IPC.',
  },
  {
    name: 'DBMS',
    category: 'CS Fundamentals',
    projects: ['appy-pie'],
    proofNote: '12-table relational schema design and elimination of 26-track query/storage ceiling.',
  },
  {
    name: 'OOP & System Design',
    category: 'CS Fundamentals',
    projects: ['ksquare', '3d-eval-engine', 'emagine'],
    proofNote: 'Decoupled architecture boundaries and portable governance rules codified in KSquare V2.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'build-with-trae',
    title: 'Build with TRAE',
    placement: '2nd Place',
    venue: 'NIT Delhi',
    date: 'Feb–Apr 2026',
    category: 'Hackathon',
    description: 'Podium finish competing against engineering teams at National Institute of Technology Delhi.',
  },
  {
    id: 'hackmsit',
    title: 'HackMSIT 1.0',
    placement: '2nd Place',
    venue: 'MSI (Maharaja Surajmal Institute)',
    date: 'Feb–Apr 2026',
    category: 'Hackathon',
    description: '2nd place overall for end-to-end engineering execution under tight hackathon constraints.',
  },
  {
    id: 'mind-installers',
    title: 'Mind Installers 4.0',
    placement: '2nd Place',
    venue: 'IIMT',
    date: 'Feb–Apr 2026',
    category: 'Hackathon',
    description: 'Secured 2nd place podium finish in the 4th edition of Mind Installers.',
  },
  {
    id: 'hackverse',
    title: 'Hackverse 2.0',
    placement: '3rd Place',
    venue: 'IILM',
    date: 'Feb–Apr 2026',
    category: 'Hackathon',
    description: '3rd place podium finish in Hackverse 2.0.',
  },
  {
    id: 'ignite',
    title: 'IGNITE 1.0',
    placement: '3rd Place',
    venue: 'GTBIT',
    date: 'Feb–Apr 2026',
    category: 'Hackathon',
    description: '3rd place podium finish at Guru Tegh Bahadur Institute of Technology.',
  },
  {
    id: 'logicx',
    title: 'LOGICX Hardware Design Competition',
    placement: '3rd Place · Team Lead',
    venue: 'BPIT (Bhagwan Parshuram Institute of Technology)',
    date: 'Nov 2024',
    category: 'Hardware',
    description:
      'Led team to design and build an Arduino-based Morse code decoder using discrete digital logic circuits.',
  },
];
