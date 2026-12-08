export type ChakraId =
  | 'crown'
  | 'thirdeye'
  | 'throat'
  | 'heart'
  | 'solar'
  | 'sacral'
  | 'root';

export interface ChakraRealmProps {
  color: string;
  glowColor: string;
}

export interface ChakraConfig {
  id: ChakraId;
  name: string;
  sanskrit: string;
  shortLabel: string;
  domain: string;
  color: string;
  glowColor: string;
  route: `/section/${ChakraId}`;
  sectionTitle: string;
  tagline: string;
  spineY: number;
  xPercent: number;
  yPercent: number;
  idleDuration: number;
  idleDirection: 1 | -1;
  asset: string;
}

export const CHAKRAS: readonly ChakraConfig[] = [
  {
    id: 'crown',
    name: 'Crown',
    sanskrit: 'Sahasrara',
    shortLabel: 'Contact',
    domain: 'Contact & Synthesis',
    color: '#C77DFF',
    glowColor: 'rgba(199, 125, 255, 0.65)',
    route: '/section/crown',
    sectionTitle: 'Crown — Contact & Synthesis',
    tagline: 'Direct transmission · Connect across the cosmos',
    spineY: 18,
    xPercent: 49.99,
    yPercent: 15.18,
    idleDuration: 45,
    idleDirection: 1,
    asset: '/assets/hero/opt/chakras/crown.webp',
  },
  {
    id: 'thirdeye',
    name: 'Third Eye',
    sanskrit: 'Ajna',
    shortLabel: 'Resume',
    domain: 'Resume & Credentials',
    color: '#7B6CFF',
    glowColor: 'rgba(123, 108, 255, 0.65)',
    route: '/section/thirdeye',
    sectionTitle: 'Third Eye — Resume & Credentials',
    tagline: 'Curriculum Vitae · Unfiltered verified record',
    spineY: 28,
    xPercent: 39.25,
    yPercent: 27.51,
    idleDuration: 52,
    idleDirection: -1,
    asset: '/assets/hero/opt/chakras/thirdeye.webp',
  },
  {
    id: 'throat',
    name: 'Throat',
    sanskrit: 'Vishuddha',
    shortLabel: 'Awards',
    domain: 'Achievements & Honors',
    color: '#37B7FF',
    glowColor: 'rgba(55, 183, 255, 0.65)',
    route: '/section/throat',
    sectionTitle: 'Throat — Achievements & Honors',
    tagline: '5× Hackathon Podiums · Hardware Design · Competitive Voice',
    spineY: 38,
    xPercent: 60.56,
    yPercent: 27.51,
    idleDuration: 48,
    idleDirection: 1,
    asset: '/assets/hero/opt/chakras/throat.webp',
  },
  {
    id: 'heart',
    name: 'Heart',
    sanskrit: 'Anahata',
    shortLabel: 'Experience',
    domain: 'Experience & Journey',
    color: '#2EE59D',
    glowColor: 'rgba(46, 229, 157, 0.65)',
    route: '/section/heart',
    sectionTitle: 'Heart — Experience & Journey',
    tagline: 'Outcome-driven timeline · Real systems shipped under load',
    spineY: 49,
    xPercent: 65.13,
    yPercent: 47.31,
    idleDuration: 42,
    idleDirection: -1,
    asset: '/assets/hero/opt/chakras/heart.webp',
  },
  {
    id: 'solar',
    name: 'Solar Plexus',
    sanskrit: 'Manipura',
    shortLabel: 'Projects',
    domain: 'The 4 Project Pillars',
    color: '#FFD23F',
    glowColor: 'rgba(255, 210, 63, 0.65)',
    route: '/section/solar',
    sectionTitle: 'Solar Plexus — The 4 Project Pillars',
    tagline: 'Center of gravity · AI Evaluation, Security, Systems & Agent Frameworks',
    spineY: 60,
    xPercent: 36.15,
    yPercent: 47.31,
    idleDuration: 54,
    idleDirection: 1,
    asset: '/assets/hero/opt/chakras/solar.webp',
  },
  {
    id: 'sacral',
    name: 'Sacral',
    sanskrit: 'Svadhisthana',
    shortLabel: 'Skills',
    domain: 'Skills Constellation',
    color: '#FF8A3D',
    glowColor: 'rgba(255, 138, 61, 0.65)',
    route: '/section/sacral',
    sectionTitle: 'Sacral — Skills Constellation',
    tagline: 'Craft & creation · Click any skill to inspect proof-of-work',
    spineY: 71,
    xPercent: 41.60,
    yPercent: 66.45,
    idleDuration: 50,
    idleDirection: -1,
    asset: '/assets/hero/opt/chakras/sacral.webp',
  },
  {
    id: 'root',
    name: 'Root',
    sanskrit: 'Muladhara',
    shortLabel: 'About',
    domain: 'Identity & Philosophy',
    color: '#FF3B4E',
    glowColor: 'rgba(255, 59, 78, 0.65)',
    route: '/section/root',
    sectionTitle: 'Root — Identity & Foundation',
    tagline: 'Karan Prashar (Knot) · The Knot of Skills · Engineering Philosophy',
    spineY: 83,
    xPercent: 58.35,
    yPercent: 66.45,
    idleDuration: 46,
    idleDirection: 1,
    asset: '/assets/hero/opt/chakras/root.webp',
  },
];

export function getChakraById(id: string): ChakraConfig | undefined {
  return CHAKRAS.find((chakra) => chakra.id === id);
}

export function isValidChakraId(id: string): id is ChakraId {
  return getChakraById(id) !== undefined;
}
