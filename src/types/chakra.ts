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
  index: string;
  name: string;
  sanskrit: string;
  shortLabel: string;
  domain: string;
  color: string;
  glowColor: string;
  route: `/section/${ChakraId}`;
  anchor: `#${ChakraId}`;
  sectionTitle: string;
  tagline: string;
  plannedScope: string;
}

export const CHAKRAS: readonly ChakraConfig[] = [
  {
    id: 'crown',
    index: '01',
    name: 'Crown',
    sanskrit: 'Sahasrara',
    shortLabel: 'Intro & Resume',
    domain: 'Introduction & Resume',
    color: '#B85CFF',
    glowColor: 'rgba(184, 92, 255, 0.55)',
    route: '/section/crown',
    anchor: '#crown',
    sectionTitle: 'Introduction & Resume',
    tagline: 'Professional introduction, personal profile, inline PDF viewer & download.',
    plannedScope: 'Profile narrative, core engineering stack, inline resume preview toggle, and one-click PDF download.',
  },
  {
    id: 'thirdeye',
    index: '02',
    name: 'Third Eye',
    sanskrit: 'Ajna',
    shortLabel: 'Projects',
    domain: 'Project Showcase',
    color: '#625BFF',
    glowColor: 'rgba(98, 91, 255, 0.55)',
    route: '/section/thirdeye',
    anchor: '#thirdeye',
    sectionTitle: 'Project Showcase',
    tagline: 'Project cards, previews, technology stack, GitHub repositories & live demos.',
    plannedScope: 'Flagship cards for 3D-Eval-Engine, Prompt Shield, Emagine, and KSquare with stack badges and direct repo/demo links.',
  },
  {
    id: 'throat',
    index: '03',
    name: 'Throat',
    sanskrit: 'Vishuddha',
    shortLabel: 'Project Docs',
    domain: 'Project Documentation',
    color: '#27B9FF',
    glowColor: 'rgba(39, 185, 255, 0.55)',
    route: '/section/throat',
    anchor: '#throat',
    sectionTitle: 'Project Documentation',
    tagline: 'Detailed architecture, engineering decisions, diagrams, implementation & outcomes.',
    plannedScope: 'Tabbed deep-dive technical specifications, system diagrams, trade-offs, and measurable engineering outcomes per project.',
  },
  {
    id: 'heart',
    index: '04',
    name: 'Heart',
    sanskrit: 'Anahata',
    shortLabel: 'Experience',
    domain: 'Experience',
    color: '#31D879',
    glowColor: 'rgba(49, 216, 121, 0.55)',
    route: '/section/heart',
    anchor: '#heart',
    sectionTitle: 'Experience',
    tagline: 'Internship, Pine Training Academy experience, responsibilities & contributions.',
    plannedScope: 'Outcome-driven work timeline covering Appy Pie LLP AI Research Internship and Pine Training Academy experience.',
  },
  {
    id: 'solar',
    index: '05',
    name: 'Solar Plexus',
    sanskrit: 'Manipura',
    shortLabel: 'Achievements',
    domain: 'Achievements',
    color: '#FFD52A',
    glowColor: 'rgba(255, 213, 42, 0.55)',
    route: '/section/solar',
    anchor: '#solar',
    sectionTitle: 'Achievements',
    tagline: 'Five hackathon wins, awards, certifications & recognitions.',
    plannedScope: '5× Hackathon podium finishes, LOGICX Hardware Design 3rd place, certifications, and competitive coding highlights.',
  },
  {
    id: 'sacral',
    index: '06',
    name: 'Sacral',
    sanskrit: 'Svadhisthana',
    shortLabel: 'Foundations',
    domain: 'Foundations & Education',
    color: '#FF8C24',
    glowColor: 'rgba(255, 140, 36, 0.55)',
    route: '/section/sacral',
    anchor: '#sacral',
    sectionTitle: 'Foundations & Education',
    tagline: 'College, school, ECE background, academic journey & technical training.',
    plannedScope: 'BPIT B.Tech ECE record, schooling, core CS/hardware fundamentals, and technical training foundation.',
  },
  {
    id: 'root',
    index: '07',
    name: 'Root',
    sanskrit: 'Muladhara',
    shortLabel: 'Contact',
    domain: 'Contact',
    color: '#FF3030',
    glowColor: 'rgba(255, 48, 48, 0.55)',
    route: '/section/root',
    anchor: '#root',
    sectionTitle: 'Contact',
    tagline: 'Email, phone, GitHub, LinkedIn & direct contact form.',
    plannedScope: 'Copyable email/phone, verified social channels, availability beacon, and direct mailto transmission composer.',
  },
];

export function getChakraById(id: string): ChakraConfig | undefined {
  return CHAKRAS.find((chakra) => chakra.id === id);
}

export function isValidChakraId(id: string): id is ChakraId {
  return getChakraById(id) !== undefined;
}
