export const SITE_CONFIG = {
  name: 'Knotfolio',
  title: 'Knotfolio — Karan Prashar (Knot) | Software Engineer',
  description:
    'A universe of ideas, expressed through technology. AI Evaluation, Backend Systems, and Creative Engineering portfolio by Karan Prashar (Knot).',
  author: 'Karan Prashar (Knot)',
  defaultUrl: 'http://localhost:3000',
} as const;

export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return new URL(SITE_CONFIG.defaultUrl);
  }
  try {
    return new URL(raw);
  } catch {
    return new URL(SITE_CONFIG.defaultUrl);
  }
}
