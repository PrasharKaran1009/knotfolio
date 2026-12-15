/**
 * Centralized Theme, Geometry & Depth-Page Registry (Single Source of Truth).
 * Every color token, RGB helper, day/night threshold, dock coordinate, and page definition
 * is imported from here — zero duplicated hex codes or magic numbers across components.
 */

export type DepthPageId =
  | 'intro'
  | 'foundations'
  | 'experience'
  | 'projects'
  | 'docs'
  | 'achievements'
  | 'contact';

export interface DepthPageConfig {
  id: DepthPageId;
  index: string;
  folder: `page00${1 | 2 | 3 | 4 | 5 | 6 | 7}`;
  shortLabel: string;
  domain: string;
  /** Primary 10% accent color (ambient glows, borders, diver thrusters, scenery) */
  color: string;
  /** High-contrast text variant for small mono badges/labels (e.g. lifted Indigo on Page 02) */
  textAccent: string;
  glowColor: string;
  route: `/section/${DepthPageId}`;
  anchor: `#${DepthPageId}`;
  sectionTitle: string;
  tagline: string;
}

export const PALETTE = {
  obsidianBg: '#080808',
  obsidianSurface: '#101010',
  obsidianElevated: '#181818',
  obsidianBorder: '#303030',
  ivory: '#F3E8D5',
  heroDay: '#FF6A00',
  heroDayHover: '#FF851B',
  heroNight: '#EAEFF5', // Moonlit Pearl
  heroNightHover: '#E2E6EB',
  heroCssAccent: 'var(--hero-accent)',
  heroCssGlow: 'var(--hero-glow)',
} as const;

export const HERO_TIMING = {
  dayStartHour: 5.5,
  nightStartHour: 19.0,
} as const;

/** Shared natural pixel coordinates of public/assets/obsidian/Isolated Mountain Lake Dock Scene.svg */
export const DOCK_SCENE = {
  width: 1671,
  height: 941,
  seatX: 344,
  seatY: 748,
  plungeX: 344 + 162,
  handoffMinPx: 290,
  handoffVhFraction: 0.5,
} as const;

export const DEPTH_PAGES: readonly DepthPageConfig[] = [
  {
    id: 'intro',
    index: '01',
    folder: 'page001',
    shortLabel: 'Intro & Resume',
    domain: 'Introduction & Resume',
    color: '#B85CFF',
    textAccent: '#C97DFF',
    glowColor: 'rgba(184, 92, 255, 0.55)',
    route: '/section/intro',
    anchor: '#intro',
    sectionTitle: 'Introduction & Resume',
    tagline: 'Professional introduction, personal profile, inline PDF viewer & download.',
  },
  {
    id: 'foundations',
    index: '02',
    folder: 'page002',
    shortLabel: 'Foundations',
    domain: 'Foundations & Education',
    color: '#625BFF',
    textAccent: '#8680FF', // Lifted periwinkle for crisp small-text contrast on #080808
    glowColor: 'rgba(98, 91, 255, 0.55)',
    route: '/section/foundations',
    anchor: '#foundations',
    sectionTitle: 'Foundations & Education',
    tagline: 'College, ECE background, core CS fundamentals, skills & technical training.',
  },
  {
    id: 'experience',
    index: '03',
    folder: 'page003',
    shortLabel: 'Experience',
    domain: 'Experience',
    color: '#27B9FF',
    textAccent: '#4CC7FF',
    glowColor: 'rgba(39, 185, 255, 0.55)',
    route: '/section/experience',
    anchor: '#experience',
    sectionTitle: 'Experience',
    tagline: 'AI Research Internship, responsibilities, architecture & measurable outcomes.',
  },
  {
    id: 'projects',
    index: '04',
    folder: 'page004',
    shortLabel: 'Projects',
    domain: 'Project Showcase',
    color: '#31D879',
    textAccent: '#4BE38D',
    glowColor: 'rgba(49, 216, 121, 0.55)',
    route: '/section/projects',
    anchor: '#projects',
    sectionTitle: 'Project Showcase',
    tagline: 'Flagship builds, technology stack, outcomes, GitHub repositories & live demos.',
  },
  {
    id: 'docs',
    index: '05',
    folder: 'page005',
    shortLabel: 'Project Docs',
    domain: 'Project Documentation',
    color: '#FFD52A',
    textAccent: '#FFD52A',
    glowColor: 'rgba(255, 213, 42, 0.55)',
    route: '/section/docs',
    anchor: '#docs',
    sectionTitle: 'Project Documentation',
    tagline: 'Detailed architecture, engineering decisions, data flow, challenges & outcomes.',
  },
  {
    id: 'achievements',
    index: '06',
    folder: 'page006',
    shortLabel: 'Achievements',
    domain: 'Achievements',
    color: '#FF8C24',
    textAccent: '#FF9E45',
    glowColor: 'rgba(255, 140, 36, 0.55)',
    route: '/section/achievements',
    anchor: '#achievements',
    sectionTitle: 'Achievements',
    tagline: 'Five hackathon podiums, hardware design award, LeetCode & open-source milestones.',
  },
  {
    id: 'contact',
    index: '07',
    folder: 'page007',
    shortLabel: 'Contact',
    domain: 'Contact',
    color: '#FF3030',
    textAccent: '#FF5454',
    glowColor: 'rgba(255, 48, 48, 0.55)',
    route: '/section/contact',
    anchor: '#contact',
    sectionTitle: 'Contact',
    tagline: 'Email, phone, GitHub, LinkedIn & direct contact form.',
  },
];

export function getDepthPageById(id: string): DepthPageConfig | undefined {
  return DEPTH_PAGES.find((page) => page.id === id);
}

export function isValidDepthPageId(id: string): id is DepthPageId {
  return getDepthPageById(id) !== undefined;
}

export function hexToRgb(hex: string, fallback: [number, number, number] = [255, 106, 0]): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  if (Number.isNaN(n)) return fallback;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function hexToRgbString(hex: string, fallback = '184, 92, 255'): string {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  if (Number.isNaN(n)) return fallback;
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}
