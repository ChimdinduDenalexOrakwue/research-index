import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function walkFiles(dir, exts) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const projectsTs = fs.readFileSync(path.join(ROOT, 'src/data/projects.ts'), 'utf8');
const appTsx = fs.readFileSync(path.join(ROOT, 'src/App.tsx'), 'utf8');
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const viteConfig = fs.readFileSync(path.join(ROOT, 'vite.config.ts'), 'utf8');
const stylesCss = fs.readFileSync(path.join(ROOT, 'src/styles.css'), 'utf8');

// 1. Validate Vite base & HTML metadata
assert.match(viteConfig, /base:\s*['"]\/['"]/, 'vite.config.ts must set base: "/"');
assert.match(
  indexHtml,
  /<title>Denalex Orakwue — Open-Source Physics, Verified Proofs &amp; Live Scientific Tools<\/title>/,
  'index.html must match the exact approved <title>',
);
assert.match(indexHtml, /property="og:title"/, 'index.html must include OpenGraph og:title');
assert.match(indexHtml, /property="og:description"/, 'index.html must include OpenGraph og:description');
assert.match(indexHtml, /name="twitter:card"/, 'index.html must include Twitter card meta');

// 2. Parse project entries strictly from the PROJECTS array in src/data/projects.ts
const projectsStart = projectsTs.indexOf('export const PROJECTS');
const projectsEnd = projectsTs.indexOf('export const FLAGSHIP_PROJECTS');
assert.ok(projectsStart !== -1 && projectsEnd > projectsStart, 'Could not locate PROJECTS array');
const projectsBlock = projectsTs.slice(projectsStart, projectsEnd);

const indexMatches = [...projectsBlock.matchAll(/index:\s*'(\d{2})'/g)].map((m) => m[1]);
assert.deepEqual(
  indexMatches,
  ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'],
  'PROJECTS must contain exactly 11 sequential projects (01–11)',
);

const idMatches = [...projectsBlock.matchAll(/id:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
const expectedIds = [
  'thermoab',
  'qldpc',
  'thermorna',
  'thermoidp',
  'solid-electrolytes',
  'openadmet',
  'bbb-kpuu',
  'huntington-kinetics',
  'exact-decode-kernels',
  'dna-storage',
  'lefttosolve',
];
assert.deepEqual(idMatches, expectedIds, 'Project IDs must match expected 11 projects in exact order');

// 3. Domain counts check (6 biology, 3 quantum, 2 materials = 11)
const domainCounts = { biology: 0, quantum: 0, materials: 0 };
for (const m of projectsBlock.matchAll(/domain:\s*'(biology|quantum|materials)'/g)) {
  domainCounts[m[1]] += 1;
}
assert.deepEqual(
  domainCounts,
  { biology: 6, quantum: 3, materials: 2 },
  'Domain counts must be Biology=6, Quantum=3, Materials=2 (total 11)',
);

// 4. Tier counts check (4 flagship, 7 catalog)
const tierCounts = { flagship: 0, catalog: 0 };
for (const m of projectsBlock.matchAll(/tier:\s*'(flagship|catalog)'/g)) {
  tierCounts[m[1]] += 1;
}
assert.deepEqual(
  tierCounts,
  { flagship: 4, catalog: 7 },
  'Tier counts must be 4 flagship (01–04) + 7 catalog (05–11)',
);

// 5. Honest Partial status strictly on BBB K_p,uu
const partialMatches = [...projectsBlock.matchAll(/statusBadge:\s*'Partial'/g)];
assert.equal(partialMatches.length, 1, 'Exactly one project (BBB K_p,uu) must carry statusBadge: Partial');
const bbbIdx = projectsBlock.indexOf("id: 'bbb-kpuu'");
const nextIdx = projectsBlock.indexOf("id: 'huntington-kinetics'");
assert.ok(
  projectsBlock.slice(bbbIdx, nextIdx).includes("statusBadge: 'Partial'"),
  'BBB K_p,uu must carry honest Partial status badge',
);

// 6. Required live URLs check (projects + footer) — ALL 8 Zenodo paper links MUST be Concept DOIs
const requiredUrls = [
  // Flagship live tools + papers (Concept DOIs) + PyPI + GitHub
  'https://thermoab.dev',
  'https://doi.org/10.5281/zenodo.24727880',
  'https://pypi.org/project/thermoab/',
  'https://github.com/ChimdinduDenalexOrakwue/thermoab',
  'https://qldpc-codes.pages.dev',
  'https://doi.org/10.5281/zenodo.24727878',
  'https://github.com/ChimdinduDenalexOrakwue/qldpc-codes',
  'https://thermorna.com',
  'https://doi.org/10.5281/zenodo.24733469',
  'https://pypi.org/project/thermorna/',
  'https://github.com/ChimdinduDenalexOrakwue/thermorna',
  'https://github.com/ChimdinduDenalexOrakwue/thermorna/releases/tag/v0.1.0-checkpoints',
  'https://thermoidp.com',
  'https://doi.org/10.5281/zenodo.24708774',
  'https://pypi.org/project/thermoidp/',
  'https://github.com/ChimdinduDenalexOrakwue/thermoidp',
  'https://github.com/ChimdinduDenalexOrakwue/thermoidp/releases/tag/v0.1.0-eval-artifacts',
  // Catalog live links (Concept DOIs)
  'https://solid-electrolytes.pages.dev',
  'https://doi.org/10.5281/zenodo.24733471',
  'https://pypi.org/project/solid-electrolytes/',
  'https://github.com/ChimdinduDenalexOrakwue/solid-electrolytes',
  'https://openadmet-physics.pages.dev',
  'https://doi.org/10.5281/zenodo.24733473',
  'https://pypi.org/project/openadmet-physics/',
  'https://github.com/ChimdinduDenalexOrakwue/openadmet-physics',
  'https://github.com/ChimdinduDenalexOrakwue/openadmet-physics/releases/tag/v0.1.0-tdc-5seed',
  'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/bbb_kpuu_v2',
  'https://huntington-kinetics.pages.dev',
  'https://doi.org/10.5281/zenodo.24708715',
  'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/huntington-somatic-cag-kinetics',
  'https://exact-decode-kernels.pages.dev',
  'https://github.com/ChimdinduDenalexOrakwue/exact-decode-kernels',
  'https://combinatorial-certificates.pages.dev',
  'https://doi.org/10.5281/zenodo.24711884',
  'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions',
  'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/releases/tag/v0.2.0-comb-certificates',
  'https://open-math-agents.pages.dev',
  'https://github.com/ChimdinduDenalexOrakwue/open-math-agents',
  // Footer profile links
  'https://orcid.org/0009-0003-9851-042X',
  'https://github.com/ChimdinduDenalexOrakwue',
  'https://pypi.org/user/DenalexOrakwue/',
  'https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A0009-0003-9851-042X',
  'https://x.com/denalexorakwue',
];

for (const url of requiredUrls) {
  assert.ok(projectsTs.includes(url), `Missing required live URL in src/data/projects.ts: ${url}`);
}

// 7. Validate every project link href is a real https:// URL (no dead # or placeholder links)
const liveKindMatches = [...projectsBlock.matchAll(/kind:\s*'live'/g)];
assert.equal(liveKindMatches.length, 10, `Expected exactly 10 live tool links, found ${liveKindMatches.length}`);
assert.match(
  projectsTs,
  /value:\s*'10',\s*\n\s*label:\s*'Live Tools'/,
  'HERO_STATS must report exactly 10 Live Tools',
);
const allProjectHrefs = [...projectsTs.matchAll(/href:\s*'([^']+)'/g)].map((m) => m[1]);
assert.ok(allProjectHrefs.length >= 29, `Expected >= 29 project links, found ${allProjectHrefs.length}`);
for (const href of allProjectHrefs) {
  assert.ok(href.startsWith('https://'), `Project link must be https://, found: ${href}`);
  assert.ok(
    !/example\.com|localhost|placeholder|todo|coming-soon|127\.0\.0\.1/i.test(href),
    `Dead or placeholder URL detected: ${href}`,
  );
  // Ensure valid URL syntax
  new URL(href);
}

// 8. Plain-English visible summary jargon check (jargon belongs strictly inside popovers)
const visibleSummaries = [...projectsTs.matchAll(/summary:\s*\n?\s*'([^']+)'/g)].map((m) => m[1]);
assert.equal(visibleSummaries.length, 11, 'Expected 11 plain-English project summaries');
const forbiddenJargon = /\b(AC-SINS|BVSE|InChIKey|Tanimoto|Schrijver|STREAM|BP-OSD|pLDDT|McCaskill|GFN2-xTB|MCRMSE)\b/i;
for (const summary of visibleSummaries) {
  assert.ok(!forbiddenJargon.test(summary), `Visible summary leaked technical jargon: ${summary}`);
}

// 9. Strict Hygiene: Zero PII, local filesystem paths, emails, forbidden attribution strings, or timing fluff
const sourceFiles = [
  path.join(ROOT, 'index.html'),
  ...walkFiles(path.join(ROOT, 'src'), ['.ts', '.tsx', '.css']),
];
const forbiddenPatterns = [
  { name: 'Forbidden affiliation label', re: new RegExp(['Independent', 'Researcher'].join(' '), 'i') },
  { name: 'Forbidden PR mention', re: new RegExp('PR\\s*#?' + '135', 'i') },
  { name: 'Local filesystem path', re: new RegExp('/' + 'Users/') },
  { name: 'Email address', re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/ },
  { name: 'Timing fluff (*ms*)', re: /\b\d+\s*ms\b|milliseconds/i },
  { name: 'Google affiliation', re: /\bGoogle\b(?! Fonts|-site-verification)/i },
  { name: 'Blanket air-stable claim', re: /\bair-stable\b/i },
  { name: 'Pathogen Spike/SARS reference', re: /\b(SARS-CoV-2|Spike\s*RBD|deep freezers?)\b/i },
  { name: 'Stale ThermoAb 17-baseline claim', re: /all 17 trained/i },
  { name: 'Stale qLDPC frontier/error claim', re: /(9\/20 novel|8 record weight-6|10[×x]\s+fewer)/i },
  { name: 'Blanket 100% Reproducible badge', re: /value:\s*'100%'/ },
  { name: 'Inaccurate AC-SINS syringe wording', re: /\bsyringe\b/i },
  { name: 'Stale 244 MILP wording (must split 229 HiGHS MILPs + 15 exact graph)', re: /244(?:\/244)?\s+MILP/i },
  { name: 'Stale OpenADMET clean_trva 0.870', re: /clean_trva\s+0\.870/i },
  {
    name: 'Pinned v1 Zenodo DOI (must use Concept DOI)',
    re: /zenodo\.(24727879|24733474|24733472|24733470|24727881|24708775|24711885|24708716)\b/,
  },
];

const licenseMatches = [...projectsBlock.matchAll(/licenseLabel:\s*'([^']+)'/g)].map((m) => m[1]);
assert.equal(licenseMatches.length, 11, 'All 11 projects must specify explicit per-project licenseLabel');
assert.ok(licenseMatches.includes('Apache-2.0'), 'LeftToSolve must carry Apache-2.0 licenseLabel');

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  for (const { name, re } of forbiddenPatterns) {
    assert.ok(!re.test(content), `Hygiene violation (${name}) in ${path.relative(ROOT, file)}`);
  }
}

// 10. Strict CSS squared-geometry check (0 border-radius > 4px, zero % or pill radii)
for (const m of stylesCss.matchAll(/border-radius\s*:\s*([^;]+);/g)) {
  const raw = m[1].trim();
  assert.ok(!raw.includes('%'), `Percent border-radius not allowed: ${raw}`);
  for (const numMatch of raw.matchAll(/(\d+(?:\.\d+)?)px/g)) {
    const px = parseFloat(numMatch[1]);
    assert.ok(px <= 4, `CSS border-radius exceeds 4px max (${px}px): ${raw}`);
  }
}

// 11. Runtime catalog filter & Featured heading / nav contract
const { FLAGSHIP_PROJECTS, filterCatalogProjects } = await import('../src/data/projects.ts');
const allCatalog = filterCatalogProjects('all');
assert.deepEqual(
  allCatalog.map((p) => p.index),
  ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'],
  "filterCatalogProjects('all') must return all 11 projects (01–11)",
);
assert.deepEqual(
  FLAGSHIP_PROJECTS.map((p) => p.index),
  ['01', '02', '03', '04'],
  'FLAGSHIP_PROJECTS must contain projects 01–04',
);
assert.equal(filterCatalogProjects('biology').length, 6, 'Biology filter must return 6 projects');
assert.equal(filterCatalogProjects('quantum').length, 3, 'Quantum & Math filter must return 3 projects');
assert.equal(filterCatalogProjects('materials').length, 2, 'Materials filter must return 2 projects');
assert.ok(!projectsTs.includes('CATALOG_ONLY_PROJECTS'), 'Unused CATALOG_ONLY_PROJECTS must be removed');
assert.match(
  appTsx,
  /<h2 id="flagship-heading" className="section-title">\s*Featured\s*<\/h2>/,
  'App.tsx must use Featured heading for #flagship-heading',
);
assert.match(appTsx, /href="#tools"[\s\S]*?>\s*Featured\s*<\/a>/, 'Primary nav must label #tools as Featured');
assert.match(appTsx, /href="#catalog"[\s\S]*?>\s*Catalog\s*<\/a>/, 'Primary nav must label #catalog as Catalog');
assert.match(appTsx, /href="#code"[\s\S]*?>\s*Code\s*<\/a>/, 'Primary nav must label #code as Code');

console.log(
  JSON.stringify(
    {
      status: 'PASS',
      projects: indexMatches.length,
      catalogAllCount: allCatalog.length,
      tiers: tierCounts,
      domains: domainCounts,
      projectLinksVerified: allProjectHrefs.length,
      requiredUrlsVerified: requiredUrls.length,
      hygieneFilesChecked: sourceFiles.length,
    },
    null,
    2,
  ),
);
