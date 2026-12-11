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
  category:
    | 'Languages'
    | 'Backend & Cloud'
    | 'AI & Evaluation'
    | 'Frontend & Tools'
    | 'CS Fundamentals';
  projects: string[];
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

export interface ProfileData {
  name: string;
  alias: string;
  handle: string;
  leetcodeHandle: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  resumePath: string;
  availability: string;
  links: {
    github: string;
    linkedin: string;
    leetcode: string;
  };
  education: {
    institution: string;
    degree: string;
    period: string;
    cgpa: string;
    location: string;
  };
  originStory: string;
  principles: {
    number: string;
    title: string;
    description: string;
  }[];
}

export interface PortfolioContent {
  profile: ProfileData;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  skills: SkillNode[];
  achievements: AchievementItem[];
}
