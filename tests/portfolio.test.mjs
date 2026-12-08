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

test('Canonical chakra registry exports 7 unique chakras with valid routes, bounds, and assets', async () => {
  const chakraModule = await import('../src/types/chakra.ts');
  const { CHAKRAS, getChakraById, isValidChakraId } = chakraModule;

  assert.equal(CHAKRAS.length, 7, 'Expected exactly 7 chakras');

  const ids = new Set();
  for (const chakra of CHAKRAS) {
    assert.ok(!ids.has(chakra.id), `Duplicate chakra id: ${chakra.id}`);
    ids.add(chakra.id);

    assert.equal(chakra.route, `/section/${chakra.id}`);
    assert.match(chakra.color, /^#[0-9A-Fa-f]{6}$/);
    assert.ok(chakra.xPercent > 0 && chakra.xPercent < 100, `Invalid xPercent for ${chakra.id}`);
    assert.ok(chakra.yPercent > 0 && chakra.yPercent < 100, `Invalid yPercent for ${chakra.id}`);
    assert.ok(chakra.idleDuration > 0, `Invalid idleDuration for ${chakra.id}`);
    assert.ok(
      chakra.idleDirection === 1 || chakra.idleDirection === -1,
      `Invalid idleDirection for ${chakra.id}`
    );
    assert.ok(publicAssetExists(chakra.asset), `Missing chakra asset on disk: ${chakra.asset}`);
    assert.equal(getChakraById(chakra.id)?.id, chakra.id);
    assert.equal(isValidChakraId(chakra.id), true);
  }

  assert.equal(getChakraById('nonexistent-chakra'), undefined);
  assert.equal(isValidChakraId('nonexistent-chakra'), false);
});

test('Portfolio data has 4 verified GitHub flagship projects and valid skill cross-references', async () => {
  const portfolio = await import('../src/data/portfolio.ts');
  const { PROFILE, PROJECTS, SKILLS, EXPERIENCES, ACHIEVEMENTS } = portfolio;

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
  for (const project of PROJECTS) {
    assert.ok(project.metrics.length >= 3, `Project ${project.slug} needs >= 3 metrics`);
    assert.ok(
      project.architectureHighlights.length >= 3,
      `Project ${project.slug} needs >= 3 highlights`
    );
    assert.ok(project.technologies.length >= 3, `Project ${project.slug} needs >= 3 technologies`);
  }

  for (const skill of SKILLS) {
    assert.ok(skill.projects.length >= 1, `Skill ${skill.name} has no proof-of-work projects`);
    for (const slug of skill.projects) {
      assert.ok(validSlugs.has(slug), `Skill ${skill.name} references unknown slug: ${slug}`);
    }
  }
});

test('All active hero assets referenced in SacredHeroArt exist on disk', () => {
  const heroSrc = readText('src/components/SacredHeroArt.tsx');
  const matches = [...heroSrc.matchAll(/(\/assets\/[^'"`]+)/g)].map((m) => m[1]);
  assert.ok(matches.length >= 2, 'Expected sacred geometry and silhouette asset references');
  for (const assetPath of matches) {
    assert.ok(publicAssetExists(assetPath), `Missing hero asset: ${assetPath}`);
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

test('SectionRealmView dispatches every canonical chakra ID to an existing realm component', async () => {
  const { CHAKRAS } = await import('../src/types/chakra.ts');
  const dispatcherSrc = readText('src/components/SectionRealmView.tsx');

  for (const chakra of CHAKRAS) {
    assert.ok(
      dispatcherSrc.includes(`case '${chakra.id}':`),
      `SectionRealmView is missing case branch for chakra '${chakra.id}'`
    );
  }

  const realmFiles = [
    'src/components/realms/RootRealm.tsx',
    'src/components/realms/SacralRealm.tsx',
    'src/components/realms/SolarRealm.tsx',
    'src/components/realms/HeartRealm.tsx',
    'src/components/realms/ThroatRealm.tsx',
    'src/components/realms/ThirdEyeRealm.tsx',
    'src/components/realms/CrownRealm.tsx',
  ];
  for (const file of realmFiles) {
    assert.ok(fileExistsAndNonEmpty(file), `Missing realm component: ${file}`);
  }
});

test('ChakraInteractiveOverlay isolates unmount timer cleanup from activeChakra Escape effect', () => {
  const overlaySrc = readText('src/components/ChakraInteractiveOverlay.tsx');
  assert.match(
    overlaySrc,
    /useEffect\(\(\) => \{\s*return \(\) => \{\s*if \(navTimerRef\.current\)/,
    'Expected dedicated unmount-only useEffect for navTimerRef cleanup'
  );
  const escapeEffectMatch = overlaySrc.match(
    /window\.addEventListener\('keydown', handleEscape\);[\s\S]*?\[activeChakra, router\]/
  );
  assert.ok(escapeEffectMatch, 'Expected Escape keydown effect bound to [activeChakra, router]');
  assert.ok(
    !escapeEffectMatch[0].includes('clearTimeout'),
    'Escape effect cleanup must not clear navTimerRef (cancels navigation timer on activeChakra state update)'
  );
});

test('Reduced-motion CSS, keyboard guards, and ARIA attributes are enforced', () => {
  const css = readText('src/app/globals.css');
  const reducedMotionBlock = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
  for (const cls of [
    '.animate-chakra-cw',
    '.animate-chakra-ccw',
    '.animate-silhouette-breathe',
    '.animate-nebula-a',
    '.animate-nebula-b',
    '.animate-star-twinkle',
  ]) {
    assert.ok(reducedMotionBlock.includes(cls), `Missing ${cls} in prefers-reduced-motion block`);
  }

  const solarSrc = readText('src/components/realms/SolarRealm.tsx');
  assert.ok(
    solarSrc.includes('e.metaKey || e.ctrlKey || e.altKey'),
    'SolarRealm keydown handler must ignore modified keyboard shortcuts'
  );

  const audioSrc = readText('src/components/AudioToggle.tsx');
  assert.ok(audioSrc.includes('ctx.resume()'), 'AudioToggle should resume suspended AudioContext');
  assert.ok(audioSrc.includes('aria-label='), 'AudioToggle button must include aria-label');

  const tabsSrc = readText('src/components/RightChakraTabs.tsx');
  assert.ok(tabsSrc.includes('aria-current='), 'RightChakraTabs links must indicate aria-current');
});

test('Security headers, architecture diagrams, and documentation suite are complete and consistent', () => {
  const nextConfig = readText('next.config.ts');
  assert.ok(nextConfig.includes('X-Content-Type-Options'));
  assert.ok(nextConfig.includes('X-Frame-Options'));
  assert.ok(nextConfig.includes('SAMEORIGIN'));
  assert.ok(nextConfig.includes('Referrer-Policy'));
  assert.ok(nextConfig.includes('Permissions-Policy'));

  const svg = readText('docs/architecture.svg');
  assert.ok(svg.startsWith('<svg') && svg.trim().endsWith('</svg>'));
  assert.ok(svg.includes('SectionRealmView'), 'architecture.svg should reference SectionRealmView');
  assert.ok(!svg.includes('ChakraRealmShell'), 'architecture.svg should not contain stale ChakraRealmShell');

  const mmd = readText('docs/architecture.mmd');
  assert.ok(mmd.includes('flowchart'));
  assert.ok(mmd.includes('SectionRealmView.tsx'));

  for (const docPath of [
    'README.md',
    'docs/PROJECT_AUDIT.md',
    'docs/ARCHITECTURE.md',
    'docs/DESIGN_DECISIONS.md',
    'docs/DEVELOPMENT_LOG.md',
    'docs/ROADMAP.md',
    'docs/FINAL_ENGINEERING_REPORT.md',
  ]) {
    assert.ok(fileExistsAndNonEmpty(docPath), `Missing or empty documentation file: ${docPath}`);
  }
});
