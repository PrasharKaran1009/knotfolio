export interface ChakraConfig {
  id: string;
  name: string;
  sanskrit: string;
  color: string;
  glowColor: string;
  route: string;
  sectionTitle: string;
  tagline: string;
  spineY: number; // Percentage down the spine (0 to 100)
}

export const CHAKRAS: ChakraConfig[] = [
  {
    id: 'crown',
    name: 'Crown',
    sanskrit: 'Sahasrara',
    color: '#C77DFF',
    glowColor: 'rgba(199, 125, 255, 0.7)',
    route: '/section/crown',
    sectionTitle: 'Crown — Contact & Synthesis',
    tagline: 'Direct synthesis · Connect across the cosmos',
    spineY: 18,
  },
  {
    id: 'thirdeye',
    name: 'Third Eye',
    sanskrit: 'Ajna',
    color: '#7B6CFF',
    glowColor: 'rgba(123, 108, 255, 0.7)',
    route: '/section/thirdeye',
    sectionTitle: 'Third Eye — Resume & Credentials',
    tagline: 'Curriculum Vitae · The verified record',
    spineY: 28,
  },
  {
    id: 'throat',
    name: 'Throat',
    sanskrit: 'Vishuddha',
    color: '#37B7FF',
    glowColor: 'rgba(55, 183, 255, 0.7)',
    route: '/section/throat',
    sectionTitle: 'Throat — Achievements & Honors',
    tagline: 'Hackathons · Recognition · Voice of impact',
    spineY: 38,
  },
  {
    id: 'heart',
    name: 'Heart',
    sanskrit: 'Anahata',
    color: '#2EE59D',
    glowColor: 'rgba(46, 229, 157, 0.7)',
    route: '/section/heart',
    sectionTitle: 'Heart — Experience & Journey',
    tagline: 'Outcome-driven timeline · Where ideas matured',
    spineY: 49,
  },
  {
    id: 'solar',
    name: 'Solar Plexus',
    sanskrit: 'Manipura',
    color: '#FFD23F',
    glowColor: 'rgba(255, 210, 63, 0.7)',
    route: '/section/solar',
    sectionTitle: 'Solar Plexus — The Project Pillars',
    tagline: 'Center of gravity · Systems built from scratch',
    spineY: 60,
  },
  {
    id: 'sacral',
    name: 'Sacral',
    sanskrit: 'Svadhishthana',
    color: '#FF8A3D',
    glowColor: 'rgba(255, 138, 61, 0.7)',
    route: '/section/sacral',
    sectionTitle: 'Sacral — Skills Constellation',
    tagline: 'Craft & creation · Interactive domain map',
    spineY: 71,
  },
  {
    id: 'root',
    name: 'Root',
    sanskrit: 'Muladhara',
    color: '#FF3B4E',
    glowColor: 'rgba(255, 59, 78, 0.7)',
    route: '/section/root',
    sectionTitle: 'Root — Identity & Foundation',
    tagline: 'Karan (Knot) · The Knot of Skills · Philosophy',
    spineY: 83,
  },
];
