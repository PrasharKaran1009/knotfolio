import fs from 'node:fs';
import path from 'node:path';
import type {
  AchievementItem,
  ExperienceItem,
  PortfolioContent,
  ProfileData,
  ProjectItem,
  SkillNode,
} from '@/types/portfolio';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function readJsonFile<T>(filePath: string): T {
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw) as T;
}

function readJsonFolder<T>(subDir: string): T[] {
  const dirPath = path.join(CONTENT_DIR, subDir);
  if (!fs.existsSync(dirPath)) return [];

  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith('.json'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => readJsonFile<T>(path.join(dirPath, file)));
}

/**
 * Build-time / Server-only punchcard loader.
 * Drop a new .json file into content/projects/ or content/experience/, or edit
 * content/profile.json, content/skills.json, or content/achievements.json and push —
 * Vercel rebuilds automatically with zero React code edits.
 */
export function loadPortfolioContent(): PortfolioContent {
  return {
    profile: readJsonFile<ProfileData>(path.join(CONTENT_DIR, 'profile.json')),
    projects: readJsonFolder<ProjectItem>('projects'),
    experiences: readJsonFolder<ExperienceItem>('experience'),
    skills: readJsonFile<SkillNode[]>(path.join(CONTENT_DIR, 'skills.json')),
    achievements: readJsonFile<AchievementItem[]>(path.join(CONTENT_DIR, 'achievements.json')),
  };
}
