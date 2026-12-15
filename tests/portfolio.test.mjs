import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function readText(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), 'utf8');
}

function fileExistsAndNonEmpty(relPath) {
  const diskPath = path.join(rootDir, relPath);
  return fs.existsSync(diskPath) && fs.statSync(diskPath).size > 0;
}

function publicAssetExists(urlPath) {
  const clean = decodeURIComponent(urlPath.replace(/^\//, ''));
  return fileExistsAndNonEmpty(path.join('public', clean));
}

test('Centralized depth-page registry exports 7 sections (01 -> 07) with valid anchors and accents', async () => {
  const themeModule = await import('../src/config/theme.ts');
  const { DEPTH_PAGES, getDepthPageById, isValidDepthPageId } = themeModule;

  assert.equal(DEPTH_PAGES.length, 7, 'Expected exactly 7 depth pages');
  assert.deepEqual(
    DEPTH_PAGES.map((p) => p.id),
    ['intro', 'foundations', 'experience', 'projects', 'docs', 'achievements', 'contact'],
    'Expected top-to-bottom Page 01 -> Page 07 scroll order'
  );

  for (let i = 0; i < DEPTH_PAGES.length; i++) {
    const page = DEPTH_PAGES[i];
    assert.equal(page.index, `0${i + 1}`);
    assert.equal(page.route, `/section/${page.id}`);
    assert.equal(page.anchor, `#${page.id}`);
    assert.match(page.color, /^#[0-9A-Fa-f]{6}$/);
    assert.equal(getDepthPageById(page.id)?.id, page.id);
    assert.equal(isValidDepthPageId(page.id), true);
  }

  assert.equal(getDepthPageById('nonexistent-page'), undefined);
  assert.equal(isValidDepthPageId('nonexistent-page'), false);
});

test('Obsidian modular hero assets exist on disk and stay under 3 MB total public budget', () => {
  const mSrc = readText('src/components/page000/HeroMountainsLayer.tsx');
  const matches = [...mSrc.matchAll(/(\/assets\/[^'"`]+)/g)].map((m) => m[1]);
  assert.ok(matches.length >= 1, 'Expected hero dock scene asset reference');
  for (const assetPath of matches) {
    assert.ok(publicAssetExists(assetPath), `Missing obsidian hero asset: ${assetPath}`);
  }

  const walkSize = (dir) => {
    let total = 0;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      total += entry.isDirectory() ? walkSize(full) : fs.statSync(full).size;
    }
    return total;
  };
  const publicBytes = walkSize(path.join(rootDir, 'public'));
  assert.ok(publicBytes < 3 * 1024 * 1024, `public/ exceeded 3 MB budget: ${publicBytes} bytes`);
});

test('Content punchcards load 4 verified GitHub projects, experience, skills, achievements, and resume PDF', async () => {
  const { loadPortfolioContent } = await import('../src/lib/content.ts');
  const { profile: PROFILE, projects: PROJECTS, skills: SKILLS, experiences: EXPERIENCES, achievements: ACHIEVEMENTS } = loadPortfolioContent();

  assert.equal(PROJECTS.length, 4, 'Expected 4 flagship projects');
  assert.ok(publicAssetExists(PROFILE.resumePath), `Missing resume PDF: ${PROFILE.resumePath}`);
  assert.ok(EXPERIENCES.length >= 1);
  assert.ok(ACHIEVEMENTS.length >= 6);

  const requiredRepos = [
    'https://github.com/PrasharKaran1009/3D-Eval-Engine',
    'https://github.com/PrasharKaran1009/prompt-shield',
    'https://github.com/PrasharKaran1009/Emagine',
    'https://github.com/PrasharKaran1009/Ksquare',
  ];

  const actualRepos = new Set(PROJECTS.map((p) => p.githubUrl));
  for (const repo of requiredRepos) {
    assert.ok(actualRepos.has(repo), `Missing required GitHub repo: ${repo}`);
  }

  const validSlugs = new Set([...PROJECTS.map((p) => p.slug), 'appy-pie', 'knotfolio']);
  for (const skill of SKILLS) {
    assert.ok(skill.projects.length >= 1);
    for (const slug of skill.projects) {
      assert.ok(validSlugs.has(slug), `Skill ${skill.name} references unknown slug: ${slug}`);
    }
  }
});

test('Site configuration resolves NEXT_PUBLIC_SITE_URL safely', async () => {
  const { getSiteUrl, SITE_CONFIG } = await import('../src/config/site.ts');
  const original = process.env.NEXT_PUBLIC_SITE_URL;

  try {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    assert.equal(getSiteUrl().origin, new URL(SITE_CONFIG.defaultUrl).origin);

    process.env.NEXT_PUBLIC_SITE_URL = 'https://knotfolio.vercel.app';
    assert.equal(getSiteUrl().origin, 'https://knotfolio.vercel.app');

    process.env.NEXT_PUBLIC_SITE_URL = 'not-a-valid-url';
    assert.equal(getSiteUrl().origin, new URL(SITE_CONFIG.defaultUrl).origin);
  } finally {
    if (original === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = original;
    }
  }
});

test('Single-page architecture wires BrandMark, RightDotRail, ObsidianScrollHero, and 7 DepthSectionShells', () => {
  const pageSrc = readText('src/app/page.tsx');
  assert.ok(pageSrc.includes('BrandMark'));
  assert.ok(pageSrc.includes('RightDotRail'));
  assert.ok(pageSrc.includes('ObsidianScrollHero'));
  assert.ok(pageSrc.includes('DepthSectionShell'));

  const waterSrc = readText('src/components/page000/HeroWaterLayer.tsx');
  assert.ok(waterSrc.includes('IntersectionObserver'), 'HeroWaterLayer must pause offscreen');
  assert.ok(waterSrc.includes('prefers-reduced-motion'), 'HeroWaterLayer must honor reduced motion');

  const railSrc = readText('src/components/shared/RightDotRail.tsx');
  assert.ok(railSrc.includes('aria-current='), 'RightDotRail buttons must expose aria-current');
});

test('Reduced-motion CSS covers all compositor animation classes and avoids broken sticky overflow', () => {
  const css = readText('src/app/globals.css');
  const cssNoComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(!cssNoComments.includes('overflow-y: auto'), 'globals.css must not set overflow-y: auto on html/body (breaks position: sticky)');
  const reducedMotionBlock = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
  assert.ok(reducedMotionBlock.includes('.animate-scroll-bob'), 'Missing .animate-scroll-bob in prefers-reduced-motion block');
});

test('Security headers and architecture documentation exist', () => {
  const nextConfig = readText('next.config.ts');
  assert.ok(nextConfig.includes('X-Content-Type-Options'));
  assert.ok(nextConfig.includes('X-Frame-Options'));
  assert.ok(nextConfig.includes('SAMEORIGIN'));
  assert.ok(nextConfig.includes('Referrer-Policy'));
  assert.ok(nextConfig.includes('Permissions-Policy'));

  assert.ok(fileExistsAndNonEmpty('blueprints/decisions/ADR-003-obsidian-single-page-scroll-architecture.md'));
  assert.ok(fileExistsAndNonEmpty('blueprints/documentation/stages/stage_3_obsidian_scroll_redesign.md'));
});
