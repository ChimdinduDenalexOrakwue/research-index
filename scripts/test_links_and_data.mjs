import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function sha8File(filePath) {
  const hash = crypto.createHash('sha256');
  const fd = fs.openSync(filePath, 'r');
  const buf = Buffer.allocUnsafe(64 * 1024);
  try {
    let n = 0;
    while ((n = fs.readSync(fd, buf, 0, buf.length, null)) > 0) {
      hash.update(buf.subarray(0, n));
    }
  } finally {
    fs.closeSync(fd);
  }
  return hash.digest('hex').slice(0, 8);
}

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
  'index.html must match the approved <title>',
);
assert.match(indexHtml, /property="og:title"/, 'index.html must include OpenGraph og:title');
assert.match(indexHtml, /property="og:description"/, 'index.html must include OpenGraph og:description');
assert.match(indexHtml, /name="twitter:card"/, 'index.html must include Twitter card meta');
assert.ok(
  indexHtml.includes('https://denalex-efficient-learning.pages.dev'),
  'index.html must link cleanly to https://denalex-efficient-learning.pages.dev',
);

// 2. Parse project entries strictly from the PROJECTS array in src/data/projects.ts
const projectsStart = projectsTs.indexOf('export const PROJECTS');
const projectsEnd = projectsTs.indexOf('export const FEATURED_PROJECTS');
assert.ok(projectsStart !== -1 && projectsEnd > projectsStart, 'Could not locate PROJECTS array');
const projectsBlock = projectsTs.slice(projectsStart, projectsEnd);

assert.ok(
  !/\bindex:\s*['"]\d+['"]/.test(projectsBlock),
  'PROJECTS must not include superfluous item numbering (01..12)',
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
  'metalbio',
  'metalgraph-hybrid',
  'sievetok-metal',
  'exact-decode-kernels',
  'dna-storage',
  'lefttosolve',
  'dualfast',
];
assert.deepEqual(idMatches, expectedIds, 'Project IDs must match expected 15 projects in exact order');

// 3. Domain counts check (6 biology, 3 quantum, 1 ai, 1 materials, 4 gpu-kernels = 15)
const domainCounts = { biology: 0, quantum: 0, ai: 0, materials: 0, 'gpu-kernels': 0 };
for (const m of projectsBlock.matchAll(/domain:\s*'(biology|quantum|ai|materials|gpu-kernels)'/g)) {
  domainCounts[m[1]] += 1;
}
assert.deepEqual(
  domainCounts,
  { biology: 6, quantum: 3, ai: 1, materials: 1, 'gpu-kernels': 4 },
  'Domain counts must be Biology=6, Quantum=3, AI & Systems=1, Materials=1, GPU Kernels=4 (total 15)',
);

// 4. Tier counts check (4 featured, 11 catalog)
const tierCounts = { featured: 0, catalog: 0 };
for (const m of projectsBlock.matchAll(/tier:\s*'(featured|catalog)'/g)) {
  tierCounts[m[1]] += 1;
}
assert.deepEqual(
  tierCounts,
  { featured: 4, catalog: 11 },
  'Tier counts must be 4 featured + 11 catalog',
);

// 5. Honest Partial status strictly on Blood-Brain Barrier Entry
const partialMatches = [...projectsBlock.matchAll(/statusBadge:\s*'Partial'/g)];
assert.equal(partialMatches.length, 1, 'Exactly one project (bbb-kpuu) must carry statusBadge: Partial');
const bbbIdx = projectsBlock.indexOf("id: 'bbb-kpuu'");
const nextIdx = projectsBlock.indexOf("id: 'huntington-kinetics'");
assert.ok(
  projectsBlock.slice(bbbIdx, nextIdx).includes("statusBadge: 'Partial'"),
  'bbb-kpuu must carry honest Partial status badge',
);

// 6. Required live URLs check — ALL 12 project Zenodo paper links MUST be Concept DOIs
const requiredUrls = [
  'https://denalex-efficient-learning.pages.dev',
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
  'https://solid-electrolytes.pages.dev',
  'https://doi.org/10.5281/zenodo.24733471',
  'https://pypi.org/project/solid-electrolytes/',
  'https://github.com/ChimdinduDenalexOrakwue/solid-electrolytes',
  'https://openadmet-physics.pages.dev',
  'https://doi.org/10.5281/zenodo.24733473',
  'https://pypi.org/project/openadmet-physics/',
  'https://github.com/ChimdinduDenalexOrakwue/openadmet-physics',
  'https://github.com/ChimdinduDenalexOrakwue/openadmet-physics/releases/tag/v0.1.0-tdc-5seed',
  'https://bbb-kpuu.pages.dev',
  'https://doi.org/10.5281/zenodo.25245313',
  'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/bbb_kpuu_v2',
  'https://huntington-kinetics.pages.dev',
  'https://doi.org/10.5281/zenodo.24708715',
  'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/huntington-somatic-cag-kinetics',
  'https://exact-decode-kernels.pages.dev',
  'https://doi.org/10.5281/zenodo.25245315',
  'https://github.com/ChimdinduDenalexOrakwue/exact-decode-kernels',
  'https://github.com/ChimdinduDenalexOrakwue/metalbio',
  'https://doi.org/10.5281/zenodo.25890387',
  'https://zenodo.org/records/25890388/files/metalbio-v0.1.0.tar.gz?download=1',
  'https://github.com/ChimdinduDenalexOrakwue/metalbio/releases/tag/v0.1.0',
  'https://github.com/ChimdinduDenalexOrakwue/metalgraph-hybrid',
  'https://doi.org/10.5281/zenodo.25890389',
  'https://zenodo.org/records/25890390/files/metalgraph-hybrid-v0.1.0.tar.gz?download=1',
  'https://github.com/ChimdinduDenalexOrakwue/metalgraph-hybrid/releases/tag/v0.1.0',
  'https://github.com/ChimdinduDenalexOrakwue/sievetok-metal',
  'https://doi.org/10.5281/zenodo.25890391',
  'https://zenodo.org/records/25890392/files/sievetok-metal-v0.1.0.tar.gz?download=1',
  'https://github.com/ChimdinduDenalexOrakwue/sievetok-metal/releases/tag/v0.1.0',
  'https://combinatorial-certificates.pages.dev',
  'https://doi.org/10.5281/zenodo.24711884',
  'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions',
  'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/releases/tag/v0.2.0-comb-certificates',
  'https://open-math-agents.pages.dev',
  'https://doi.org/10.5281/zenodo.25245317',
  'https://github.com/ChimdinduDenalexOrakwue/open-math-agents',
  'https://doi.org/10.5281/zenodo.25373798',
  'https://github.com/ChimdinduDenalexOrakwue/efficient-learning-lab',
  'https://orcid.org/0009-0003-9851-042X',
  'https://github.com/ChimdinduDenalexOrakwue',
  'https://pypi.org/user/DenalexOrakwue/',
  'https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A0009-0003-9851-042X',
  'https://x.com/denalexorakwue',
];

for (const url of requiredUrls) {
  assert.ok(projectsTs.includes(url), `Missing required live URL in src/data/projects.ts: ${url}`);
}

// 7. Validate live tool links, absence of hero KPI stat strips, and all project hrefs
const {
  AI_EXPLORER_GITHUB_URL,
  AI_EXPLORER_URL,
  DOMAIN_TABS,
  FEATURED_PROJECTS,
  METAL_KERNEL_PROJECTS,
  PROJECTS,
  filterCatalogProjects,
  filterFeaturedProjects,
} = await import('../src/data/projects.ts');

assert.equal(AI_EXPLORER_URL, 'https://denalex-efficient-learning.pages.dev');
assert.equal(
  AI_EXPLORER_GITHUB_URL,
  'https://github.com/ChimdinduDenalexOrakwue/efficient-learning-lab',
);
const dualfastProj = PROJECTS.find((p) => p.id === 'dualfast');
assert.equal(
  dualfastProj?.links.find((l) => l.kind === 'github')?.href,
  'https://github.com/ChimdinduDenalexOrakwue/efficient-learning-lab',
  'Efficient Learning catalog entry must link to efficient-learning-lab repository',
);
const effSectionTsx = fs.readFileSync(
  path.join(ROOT, 'src/components/EfficientLearningSection.tsx'),
  'utf8',
);
assert.ok(
  effSectionTsx.includes('href={AI_EXPLORER_GITHUB_URL}'),
  'EfficientLearningSection.tsx must link GitHub to AI_EXPLORER_GITHUB_URL',
);
assert.ok(!appTsx.includes('stat-strip'), 'App.tsx must not render a hero marketing KPI stat-strip');
assert.deepEqual(
  DOMAIN_TABS.map((t) => t.label),
  ['All', 'Biology', 'Quantum & Math', 'AI & Systems', 'Materials', 'GPU Kernels'],
  'DOMAIN_TABS must use clean 6-option unnumbered labels including GPU Kernels',
);
assert.deepEqual(
  METAL_KERNEL_PROJECTS.map((p) => p.id),
  ['metalbio', 'metalgraph-hybrid', 'sievetok-metal'],
  'METAL_KERNEL_PROJECTS must contain the 3 Apple Silicon Metal packages in exact order',
);

const expectedArchiveLinks = [
  ['metalbio', 'Download metalbio-v0.1.0.tar.gz', 'https://zenodo.org/records/25890388/files/metalbio-v0.1.0.tar.gz?download=1'],
  ['metalgraph-hybrid', 'Download metalgraph-hybrid-v0.1.0.tar.gz', 'https://zenodo.org/records/25890390/files/metalgraph-hybrid-v0.1.0.tar.gz?download=1'],
  ['sievetok-metal', 'Download sievetok-metal-v0.1.0.tar.gz', 'https://zenodo.org/records/25890392/files/sievetok-metal-v0.1.0.tar.gz?download=1'],
];
for (const [id, label, href] of expectedArchiveLinks) {
  const proj = PROJECTS.find((p) => p.id === id);
  const arch = proj?.links.find((l) => l.kind === 'archive');
  assert.ok(arch, `Missing archive download link on ${id}`);
  assert.equal(arch.label, label, `Unexpected archive label on ${id}`);
  assert.equal(arch.href, href, `Unexpected archive href on ${id}`);
}

const downloadBtnTsx = fs.readFileSync(path.join(ROOT, 'src/components/DownloadButton.tsx'), 'utf8');
const marksTsx = fs.readFileSync(path.join(ROOT, 'src/components/Marks.tsx'), 'utf8');
const iconLinkTsx = fs.readFileSync(path.join(ROOT, 'src/components/IconLink.tsx'), 'utf8');
assert.ok(downloadBtnTsx.includes('Download ↓'), 'DownloadButton.tsx must render "Download ↓"');
assert.ok(
  downloadBtnTsx.includes('data-download-btn="archive"') &&
    downloadBtnTsx.includes('rel="noopener noreferrer"'),
  'DownloadButton.tsx missing archive download attributes',
);
assert.ok(!marksTsx.includes('ArchiveIcon'), 'Marks.tsx must remove unused ArchiveIcon dead code');
assert.ok(!iconLinkTsx.includes('ArchiveIcon'), 'IconLink.tsx must not import removed ArchiveIcon');
for (const compFile of [
  'src/components/CatalogSection.tsx',
  'src/components/MetalKernelsSection.tsx',
  'src/components/FeaturedCard.tsx',
  'src/components/VideoLightbox.tsx',
]) {
  const src = fs.readFileSync(path.join(ROOT, compFile), 'utf8');
  assert.ok(src.includes('<DownloadButton'), `${compFile} must render <DownloadButton`);
}

const liveLinks = PROJECTS.flatMap((p) => p.links.filter((l) => l.kind === 'live'));
assert.equal(liveLinks.length, 12, `Expected 12 live tool links, found ${liveLinks.length}`);

const allProjectLinks = PROJECTS.flatMap((p) => p.links);
assert.ok(allProjectLinks.length >= 34, `Expected >= 34 project links, found ${allProjectLinks.length}`);
for (const link of allProjectLinks) {
  assert.ok(
    !/\b\d+(?:\.\d+)?\s*(?:KB|MB|pages?)\b/i.test(link.label),
    `Link label must not include file size or page count: ${link.label}`,
  );
  if (link.href.startsWith('/')) {
    const localAsset = path.join(ROOT, 'public', link.href.slice(1));
    assert.ok(fs.existsSync(localAsset), `Local project asset missing in public/: ${link.href}`);
    assert.ok(fs.statSync(localAsset).size > 0, `Local project asset is empty: ${link.href}`);
  } else if (link.href.startsWith('#')) {
    assert.match(link.href, /^#[a-z0-9-]+$/, `Invalid in-page anchor href: ${link.href}`);
  } else {
    assert.ok(
      link.href.startsWith('https://'),
      `Project link must be https://, #anchor, or local /asset: ${link.href}`,
    );
    assert.ok(
      !/example\.com|localhost|placeholder|todo|coming-soon|127\.0\.0\.1/i.test(link.href),
      `Dead or placeholder URL detected: ${link.href}`,
    );
    new URL(link.href);
  }
}

// 8. Plain-English visible summary & focus jargon check (and no marketing multipliers/file sizes)
const forbiddenJargon =
  /\b(AC-SINS|BVSE|InChIKey|Tanimoto|Schrijver|STREAM|BP-OSD|pLDDT|McCaskill|GFN2-xTB|MCRMSE|LDPC|OOD|UHS|SDP|BPE|MMLU|PhaSePro|Tm2|Kp,uu|K_p,uu)\b/i;
const marketingMultiplierRe = /\b\d+(?:\.\d+)?\s*[×x]\b/i;
for (const project of PROJECTS) {
  for (const field of [project.title, project.summary, project.focusLabel]) {
    assert.ok(!forbiddenJargon.test(field), `Visible project field leaked jargon (${project.id}): ${field}`);
    assert.ok(!marketingMultiplierRe.test(field), `Visible project field leaked marketing multiplier (${project.id}): ${field}`);
  }
}

// 9. Strict Hygiene: Zero hype words, PII, local filesystem paths, internal jargon, or PDF sizes/page counts
const sourceFiles = [
  path.join(ROOT, 'index.html'),
  ...walkFiles(path.join(ROOT, 'src'), ['.ts', '.tsx', '.css']),
];
const forbiddenPatterns = [
  {
    name: 'Forbidden hype / marketing word',
    re: /\b(breakthroughs?|revolutionary|groundbreaking|flagships?|sota|state-of-the-art|frontiers?|unprecedented|unlocks?|unlocked|supercharges?|game-changing|magic(?:al)?|paradigms?|crushes|crush|dominates?|slams?|world-first)\b/i,
  },
  { name: 'Forbidden affiliation label', re: new RegExp(['Independent', 'Researcher'].join(' '), 'i') },
  { name: 'Forbidden PR mention', re: new RegExp('PR\\s*#?' + '135', 'i') },
  { name: 'Local macOS user path', re: new RegExp('/' + 'Users/') },
  { name: 'Local Linux home path', re: new RegExp('/' + 'home/') },
  { name: 'Email address', re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/ },
  { name: 'Timing fluff (*ms*)', re: /\b\d+\s*ms\b|milliseconds/i, skipCss: true },
  { name: 'Removed Metal pkg text', re: /Metal\s+pkg/i },
  { name: 'Google affiliation', re: /\bGoogle\b(?! Fonts|-site-verification)/i },
  { name: 'Blanket air-stable claim', re: /\bair-stable\b/i },
  { name: 'Pathogen Spike/SARS reference', re: /\b(SARS-CoV-2|Spike\s*RBD|deep freezers?)\b/i },
  { name: 'Stale ThermoAb 17-baseline claim', re: /all 17 trained/i },
  { name: 'Stale qLDPC error claim', re: /(9\/20 novel|8 record weight-6|10[×x]\s+fewer)/i },
  { name: 'Blanket 100% Reproducible badge', re: /value:\s*'100%'/ },
  { name: 'Inaccurate AC-SINS syringe wording', re: /\bsyringe\b/i },
  { name: 'Stale 244 MILP wording', re: /244(?:\/244)?\s+MILP/i },
  { name: 'Stale OpenADMET clean_trva 0.870', re: /clean_trva\s+0\.870/i },
  { name: 'PDF file size or page count badge', re: /\b\d+(?:\.\d+)?\s*(?:KB|MB)\b|\b\d+-page\s+PDF\b/i },
  {
    name: 'Pinned v1 Zenodo DOI (must use Concept DOI)',
    re: /zenodo\.(24727879|24733474|24733472|24733470|24727881|24708775|24711885|24708716|25826778|25890388|25890390|25890392)\b/,
  },
  {
    name: 'Bare Zenodo record landing page (use Concept DOI or /files/*.tar.gz?download=1)',
    re: /zenodo\.org\/records?\/\d+\b(?!\/files\/[a-z0-9._-]+\.tar\.gz\?download=1\b)/i,
  },
  {
    name: 'Internal workflow jargon',
    re: /\b(v3|v4|v17|swarm|zero-trust|kill\s*gate|Sprint\s*\d+|Part\s+[123]|wave\s*\d+|Living-v2)\b/i,
  },
  {
    name: 'Superfluous meta-copy fluff (verified logs)',
    re: /\bverified\s+logs\b/i,
  },
  {
    name: 'Retracted study or claim reference',
    re: /(Conjecture136|Conjecture322|conj136_trp_iodination|conj322_mitd1_mrna_scars|49\.46%|17\.78%|7\.29%|4\.01%|2\.28%|82\.7%|25\.14|25\.1×|2\.19×|2\.192|LR-JEPA|19\/28|99\.79%|534×|288\.2×|30\.5×|77\s*K\b|744B|21\.2%\s*vs\.?\s*9\.1%|51\.25%|0\.00\s*pp|62\.5%|int6_log|0\.000\s*FIM|\bOOLONG\b|\bCUTE\b|AlphaMorph|hindsight\s+critic|cryo-resonant|analog\s+crossbars|self-speculative|\bretract(?:ed|ion|ions|s|ing)?\b|\bcode\s+audits?\b|\bCoW\s+bug\b|negative-control\s+failures|circular\s+cluster\s+calculations)/i,
  },
];

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const isCss = file.endsWith('.css');
  for (const { name, re, skipCss } of forbiddenPatterns) {
    if (skipCss && isCss) continue;
    assert.ok(!re.test(content), `Hygiene violation (${name}) in ${path.relative(ROOT, file)}`);
  }
}

// 10b. Smooth editorial motion & prefers-reduced-motion checks
for (const cssToken of [
  'cubic-bezier(0.22, 1, 0.36, 1)',
  'grid-template-rows: 0fr;',
  'grid-template-rows: 1fr;',
  '--dur-collapse: 340ms;',
  '--dur-collapse-inner: 240ms;',
  '--dur-chevron: 260ms;',
  '--dur-popover-in: 180ms;',
  '--dur-popover-out: 130ms;',
  '--dur-tooltip: 160ms;',
  '--dur-lightbox-backdrop: 220ms;',
  '--dur-lightbox-panel: 260ms;',
  '--dur-poster-zoom: 240ms;',
  '--dur-play-tint: 160ms;',
  '--dur-icon-wash: 140ms;',
  '--dur-filter-fade: 200ms;',
  'prefers-reduced-motion: reduce',
  '0.01ms !important',
]) {
  assert.ok(stylesCss.includes(cssToken), `src/styles.css missing required Pa6 motion rule: ${cssToken}`);
}
for (const compFile of [
  'src/components/EfficientLearningSection.tsx',
  'src/components/MetalKernelsSection.tsx',
]) {
  const compSrc = fs.readFileSync(path.join(ROOT, compFile), 'utf8');
  assert.ok(compSrc.includes('section-collapsible'), `${compFile} must use CSS Grid .section-collapsible`);
  assert.ok(compSrc.includes('inert={!expanded}'), `${compFile} must set inert={!expanded} when collapsed`);
}

// 10. Strict CSS squared-geometry check (0 border-radius > 4px, zero % radii)
for (const m of stylesCss.matchAll(/border-radius\s*:\s*([^;]+);/g)) {
  const raw = m[1].trim();
  assert.ok(!raw.includes('%'), `Percent border-radius not allowed: ${raw}`);
  for (const numMatch of raw.matchAll(/(\d+(?:\.\d+)?)px/g)) {
    const px = parseFloat(numMatch[1]);
    assert.ok(px <= 4, `CSS border-radius exceeds 4px max (${px}px): ${raw}`);
  }
}

// 11. Runtime catalog filter, 5-paper AI explorer modules, 13 science/history videos, and navigation contract
const { AI_PAPER_MODULES } = await import('../src/data/efficientLearning.ts');
const { HISTORY_SCRIPT_VIDEOS } = await import('../src/data/historyScripts.ts');

assert.deepEqual(
  AI_PAPER_MODULES.map((m) => m.name),
  ['Tessera', 'Living Memory', 'DualFast', 'IsoBit', 'Equinox'],
  'AI_PAPER_MODULES must list all 5 explorer papers in exact order',
);
assert.deepEqual(
  AI_PAPER_MODULES.map((m) => m.video.slug),
  [
    'tessera_2bit_lattices',
    'living_memory',
    'dualfast_attention',
    'isobit_proper_time',
    'equinox_parallel_decoding',
  ],
  'AI_PAPER_MODULES video slugs must match all 5 standalone videos in exact order',
);
assert.deepEqual(
  AI_PAPER_MODULES.map((m) => m.video.duration),
  ['3:32', '3:20', '3:13', '3:10', '3:05'],
  'AI_PAPER_MODULES video durations must match exact standalone lengths',
);
for (const mod of AI_PAPER_MODULES) {
  assert.ok(mod.summary.length >= 30, `AI module ${mod.id} missing clear conceptual summary`);
  assert.ok(!marketingMultiplierRe.test(mod.summary), `AI module ${mod.id} summary leaked multiplier: ${mod.summary}`);
  assert.match(mod.doiUrl, /^https:\/\/doi\.org\/10\.5281\/zenodo\.\d+$/, `AI module ${mod.id} missing Concept DOI URL`);
}
assert.deepEqual(
  AI_PAPER_MODULES.map((m) => m.doiUrl),
  [
    'https://doi.org/10.5281/zenodo.25614221',
    'https://doi.org/10.5281/zenodo.25614223',
    'https://doi.org/10.5281/zenodo.25614225',
    'https://doi.org/10.5281/zenodo.25614227',
    'https://doi.org/10.5281/zenodo.25819791',
  ],
  'AI_PAPER_MODULES Concept DOIs must match all 5 live Zenodo records in exact order',
);

const expectedScienceProjectVideos = [
  ['thermoab', 'thermoab_antibodies', '3:05'],
  ['qldpc', 'qldpc_quantum_codes', '2:48'],
  ['thermorna', 'thermorna_folding', '3:04'],
  ['thermoidp', 'thermoidp_droplets', '3:13'],
  ['solid-electrolytes', 'solid_electrolytes', '2:58'],
  ['openadmet', 'openadmet_drug_safety', '2:51'],
  ['bbb-kpuu', 'bbb_brain_entry', '3:05'],
  ['huntington-kinetics', 'huntington_kinetics', '2:38'],
  ['metalbio', 'metalbio_kernels', '2:59'],
  ['metalgraph-hybrid', 'metalgraph_hybrid_kernels', '2:39'],
  ['sievetok-metal', 'sievetok_metal_kernels', '2:56'],
  ['exact-decode-kernels', 'gpu_serving_kernels', '2:46'],
  ['dna-storage', 'dna_storage_bounds', '2:45'],
  ['lefttosolve', 'erdos_and_lean_proofs', '3:25'],
];

const scienceVideosSrcDir = path.resolve(ROOT, '..', 'videos');
const aiVideosSrcDir = path.resolve(ROOT, '..', '..', 'efficient_learning_lab', 'videos');
const { VIDEO_ETAGS } = await import('../functions/videos/videoSizes.ts');

function expectedVideoSha8(srcDir, slug) {
  const fileName = `${slug}.mp4`;
  const etag = VIDEO_ETAGS[fileName];
  assert.ok(etag, `Missing VIDEO_ETAGS entry for ${fileName}`);
  const etagSha8 = etag.replace(/"/g, '').slice(0, 8);
  const srcPath = path.join(srcDir, fileName);
  if (fs.existsSync(srcPath)) {
    const diskSha8 = sha8File(srcPath);
    assert.equal(diskSha8, etagSha8, `VIDEO_ETAGS mismatch vs disk MP4 for ${fileName}`);
    return diskSha8;
  }
  return etagSha8;
}

for (const [id, slug, duration] of expectedScienceProjectVideos) {
  const proj = PROJECTS.find((p) => p.id === id);
  assert.ok(proj?.video, `Missing video metadata on project ${id}`);
  assert.equal(proj.video.slug, slug, `Unexpected video slug for ${id}`);
  assert.equal(proj.video.duration, duration, `Unexpected video duration for ${id}`);
  assert.equal(proj.video.posterSrc, `/videos/${slug}.jpg`);
  const expectedSha8 = expectedVideoSha8(scienceVideosSrcDir, slug);
  assert.equal(proj.video.videoUrl, `/videos/${slug}.mp4?v=${expectedSha8}`);
  assert.equal(proj.video.captionsSrc, `/videos/${slug}.vtt`);
}

assert.deepEqual(
  HISTORY_SCRIPT_VIDEOS.map((h) => [h.video.slug, h.video.duration]),
  [
    ['italian_cipher_1520', '3:32'],
    ['ancient_scripts_khipu', '3:23'],
  ],
  'HISTORY_SCRIPT_VIDEOS must contain both history/ancient scripts videos with exact durations',
);
for (const item of HISTORY_SCRIPT_VIDEOS) {
  const expectedSha8 = expectedVideoSha8(scienceVideosSrcDir, item.video.slug);
  assert.equal(item.video.videoUrl, `/videos/${item.video.slug}.mp4?v=${expectedSha8}`);
}
const cipherHistory = HISTORY_SCRIPT_VIDEOS.find((h) => h.id === 'italian-cipher-1520');
assert.deepEqual(
  (cipherHistory?.links ?? []).map((l) => l.href),
  ['https://doi.org/10.5281/zenodo.25826777'],
  'italian-cipher-1520 must link to Concept DOI https://doi.org/10.5281/zenodo.25826777',
);
assert.ok(
  fs.existsSync(path.join(ROOT, 'public/papers/Cistarelli_1520_Cipher_v1.pdf')),
  'public/papers/Cistarelli_1520_Cipher_v1.pdf must exist',
);
const khipuHistory = HISTORY_SCRIPT_VIDEOS.find((h) => h.id === 'ancient-scripts-khipu');
assert.deepEqual(
  (khipuHistory?.links ?? []).map((l) => l.href),
  ['https://doi.org/10.5281/zenodo.25245328', 'https://doi.org/10.5281/zenodo.24414036'],
  'ancient-scripts-khipu must link Inka Khipu and Four Short Notes Concept DOIs',
);

const publicVideosDir = path.join(ROOT, 'public/videos');
assert.ok(fs.existsSync(publicVideosDir), 'public/videos/ directory must exist');

const aiSlugs = AI_PAPER_MODULES.map((m) => m.video.slug);
const scienceSlugs = [
  ...expectedScienceProjectVideos.map(([, slug]) => slug),
  ...HISTORY_SCRIPT_VIDEOS.map((h) => h.video.slug),
];
const all21Slugs = [...aiSlugs, ...scienceSlugs];
assert.equal(all21Slugs.length, 21, 'Expected exactly 21 total embedded videos');

for (const slug of all21Slugs) {
  const posterPath = path.join(publicVideosDir, `${slug}.jpg`);
  const captionPath = path.join(publicVideosDir, `${slug}.vtt`);
  assert.ok(fs.existsSync(posterPath), `Missing video poster: /videos/${slug}.jpg`);
  assert.ok(fs.existsSync(captionPath), `Missing video VTT: /videos/${slug}.vtt`);
  const posterSize = fs.statSync(posterPath).size;
  const captionSize = fs.statSync(captionPath).size;
  const maxPosterBytes = scienceSlugs.includes(slug) ? 100 * 1024 : 120 * 1024;
  assert.ok(
    posterSize > 0 && posterSize < maxPosterBytes,
    `Poster size out of bounds for ${slug}: ${posterSize}`,
  );
  assert.ok(captionSize > 0 && captionSize < 5 * 1024, `VTT size out of bounds for ${slug}: ${captionSize}`);
  assert.ok(
    fs.readFileSync(captionPath, 'utf8').startsWith('WEBVTT'),
    `Caption file must start with WEBVTT: /videos/${slug}.vtt`,
  );
}

for (const mod of AI_PAPER_MODULES) {
  const expectedAiSha8 = expectedVideoSha8(aiVideosSrcDir, mod.video.slug);
  assert.equal(
    mod.video.videoUrl,
    `/videos/${mod.video.slug}.mp4?v=${expectedAiSha8}`,
    `Same-origin video URL mismatch for ${mod.id}`,
  );
  assert.equal(
    mod.sandboxUrl,
    `https://denalex-efficient-learning.pages.dev/#${mod.id}`,
    `Sandbox URL mismatch for ${mod.id}`,
  );
}

const routesJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/_routes.json'), 'utf8'));
assert.deepEqual(routesJson, {
  version: 1,
  include: ['/videos/*.mp4', '/papers/DualFast_EfficientLearning_v1.pdf'],
  exclude: [],
});

const headersText = fs.readFileSync(path.join(ROOT, 'public/_headers'), 'utf8');
assert.ok(headersText.includes('/videos/*'), 'public/_headers must include /videos/* rule');
assert.ok(
  headersText.includes('Access-Control-Allow-Origin: *'),
  'public/_headers must set Access-Control-Allow-Origin: *',
);
assert.ok(
  headersText.includes('Cache-Control: public, max-age=86400'),
  'public/_headers must set Cache-Control: public, max-age=86400',
);
assert.ok(
  headersText.includes('X-Robots-Tag: index, follow') && headersText.includes('X-Robots-Tag: noindex'),
  'public/_headers must preserve existing X-Robots-Tag rules verbatim',
);

const gitignoreText = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8');
assert.ok(
  gitignoreText.includes('public/videos/*.mp4'),
  'portfolio_web/.gitignore must ignore public/videos/*.mp4',
);

const lightboxTsx = fs.readFileSync(path.join(ROOT, 'src/components/VideoLightbox.tsx'), 'utf8');
const webvttTs = fs.readFileSync(path.join(ROOT, 'src/components/webvttCaptions.ts'), 'utf8');
for (const token of [
  'export interface LightboxVideo',
  'createPortal',
  'controls',
  'playsInline',
  'preload="auto"',
  'prepareSafeWebVttCaptions',
  'configureInlineMobileVideo',
  'Escape',
  '.pause()',
  'video.primaryLink',
]) {
  assert.ok(lightboxTsx.includes(token), `VideoLightbox.tsx missing expected token: ${token}`);
}
for (const token of [
  'webkit-playsinline',
  "addTextTrack('captions', 'English', 'en')",
  "mode = 'disabled'",
]) {
  assert.ok(webvttTs.includes(token), `webvttCaptions.ts missing expected token: ${token}`);
}
assert.ok(
  !lightboxTsx.includes('crossOrigin="anonymous"'),
  'VideoLightbox.tsx must not set crossOrigin="anonymous" (breaks iOS Safari Range playback)',
);
assert.ok(
  !/<track\b/.test(lightboxTsx),
  'VideoLightbox.tsx must not render DOM <track> (captions attach programmatically via addTextTrack)',
);

const allCatalog = filterCatalogProjects('all');
assert.deepEqual(
  allCatalog.map((p) => p.id),
  expectedIds,
  "filterCatalogProjects('all') must return all 15 projects",
);
assert.deepEqual(
  FEATURED_PROJECTS.map((p) => p.id),
  ['thermoab', 'qldpc', 'thermorna', 'thermoidp'],
  'FEATURED_PROJECTS must contain the 4 featured projects',
);
assert.equal(filterCatalogProjects('biology').length, 6, 'Biology filter must return 6 projects');
assert.equal(filterCatalogProjects('quantum').length, 3, 'Quantum & Math filter must return 3 projects');
assert.equal(filterCatalogProjects('ai').length, 1, 'AI & Systems filter must return 1 project');
assert.equal(filterCatalogProjects('materials').length, 1, 'Materials filter must return 1 project');
assert.deepEqual(
  filterCatalogProjects('gpu-kernels').map((p) => p.id),
  ['metalbio', 'metalgraph-hybrid', 'sievetok-metal', 'exact-decode-kernels'],
  'GPU Kernels filter must return all 4 GPU projects without duplicates',
);
assert.equal(filterFeaturedProjects('all').length, 4, 'Featured All must return 4 featured projects');
assert.equal(filterFeaturedProjects('biology').length, 6, 'Featured Biology filter must return 6 matching projects');
assert.equal(filterFeaturedProjects('quantum').length, 3, 'Featured Quantum & Math filter must return 3 matching projects');
assert.equal(filterFeaturedProjects('ai').length, 1, 'Featured AI & Systems filter must return 1 matching project');
assert.equal(filterFeaturedProjects('materials').length, 1, 'Featured Materials filter must return 1 matching project');
assert.equal(filterFeaturedProjects('gpu-kernels').length, 4, 'Featured GPU Kernels filter must return 4 matching projects');

assert.match(appTsx, /href="#tools"[\s\S]*?>\s*Featured\s*<\/a>/, 'Primary nav must label #tools as Featured');
assert.match(appTsx, /href="#catalog"[\s\S]*?>\s*Catalog\s*<\/a>/, 'Primary nav must label #catalog as Catalog');
for (const bannedHeader of ['ProjectSwitcher', 'TechnicalNotesDrawer', 'AI Explorer', 'Efficient AI', 'Biology Checks', 'href="#code"']) {
  assert.ok(!appTsx.includes(bannedHeader), `App.tsx header must not include removed element: ${bannedHeader}`);
}
const footerTsx = fs.readFileSync(path.join(ROOT, 'src/components/Footer.tsx'), 'utf8');
assert.ok(!footerTsx.includes('AI_EXPLORER_URL') && !footerTsx.includes('AI Explorer'), 'Footer must not render AI Explorer');
assert.ok(!effSectionTsx.includes('Sandbox ↗'), 'EfficientLearningSection must not render Sandbox links');
const packagesTsx = fs.readFileSync(path.join(ROOT, 'src/components/PackagesBar.tsx'), 'utf8');
assert.ok(!packagesTsx.includes('>terminal<'), 'PackagesBar must not render terminal wording');
const conjTsx = fs.readFileSync(path.join(ROOT, 'src/components/ConjecturesSection.tsx'), 'utf8');
assert.ok(conjTsx.includes('Hypothesis Tests'), 'ConjecturesSection must be titled Hypothesis Tests');
assert.ok(!conjTsx.includes('Biology Checks'), 'ConjecturesSection must not use old Biology Checks title');
assert.ok(!conjTsx.includes('metric-tray'), 'ConjecturesSection must not render metric-tray monospace boxes');

// 12. Strict 11th-grade readability & asset verification for Hypothesis Tests
const { CONJECTURE_STUDIES, BIOLOGY_CHECKS_SOURCE_POPOVER, VERDICT_TABS, filterConjectureStudies } =
  await import('../src/data/conjectures.ts');
assert.ok(
  !filterConjectureStudies('constrained').some((s) => s.id === 'microbial-protein-zippers'),
  'Ruled out card (microbial-protein-zippers) must not appear in Narrowed filter bucket',
);
assert.ok(
  filterConjectureStudies('falsified').some((s) => s.id === 'microbial-protein-zippers'),
  'microbial-protein-zippers must appear in Ruled out filter bucket',
);
for (const study of CONJECTURE_STUDIES) {
  assert.ok(
    !study.links.some((l) => l.label.includes('Chart')),
    `Hypothesis test card must not include Chart link (${study.id})`,
  );
}
assert.equal(
  CONJECTURE_STUDIES.length,
  13,
  'Expected 13 active biology check cards (9 active preprints across 10 cards + 3 tool case studies)',
);
for (const retractedId of ['bacterial-trp-iodination', 'human-mitd1-mrna-scars']) {
  assert.ok(
    !CONJECTURE_STUDIES.some((s) => s.id === retractedId),
    `Retracted study must not appear in CONJECTURE_STUDIES: ${retractedId}`,
  );
}
assert.deepEqual(
  VERDICT_TABS.map((t) => t.label),
  ['All', 'Confirmed', 'Narrowed', 'Ruled out'],
  'VERDICT_TABS must use clean unnumbered labels',
);
assert.match(
  BIOLOGY_CHECKS_SOURCE_POPOVER.body,
  /Genome Gazing/,
  'Source attribution must live inside BIOLOGY_CHECKS_SOURCE_POPOVER',
);

const bareCatalogNumRe = /#\d+|\bConjecture\b|\bEntry\s+\d+\b/i;
const studyJargonRe =
  /\b(FWL|SASA|FR2|BPP|CALVADOS-3|AFDB|GFN2-xTB|MWU|TOP2B|ds005127|PRJNA510831|RMD|TC-NER|WES|VCF|NNLS|STR|SNV|AA|pLDDT|MPNN|IC|ddG|ESM2|H3K27ac|GSE\d+|PMC\d+|C57BL\/6N|BALB\/c|MITD1|MC38|LINC03112|SERCA2|ERFAD)\b/;
for (const study of CONJECTURE_STUDIES) {
  const visibleFields = [
    study.topicLabel,
    study.title,
    study.summaryNote,
    study.popover.metaValue ?? '',
    ...study.verdicts.map((v) => v.label),
    ...study.links.map((l) => l.label),
  ];
  for (const text of visibleFields) {
    assert.ok(
      !bareCatalogNumRe.test(text),
      `Visible biology check leaked catalog number/jargon in "${study.id}": ${text}`,
    );
    assert.ok(
      !studyJargonRe.test(text),
      `Visible biology check leaked unexplained acronym in "${study.id}": ${text}`,
    );
    assert.ok(
      !/\b\d+(?:\.\d+)?\s*(?:KB|MB)\b|\b\d+-page\b/i.test(text),
      `Visible biology check leaked PDF size/page count in "${study.id}": ${text}`,
    );
  }
  for (const relPath of [study.thumbnailSrc, study.fullFigureSrc]) {
    assert.ok(relPath.startsWith('/'), `Study asset must be site-relative: ${relPath}`);
    const fullPath = path.join(ROOT, 'public', relPath.slice(1));
    assert.ok(fs.existsSync(fullPath), `Missing public asset for "${study.id}": ${relPath}`);
  }
  for (const link of study.links) {
    if (link.href.startsWith('/')) {
      const fullPath = path.join(ROOT, 'public', link.href.slice(1));
      assert.ok(fs.existsSync(fullPath), `Missing public link asset for "${study.id}": ${link.href}`);
    } else {
      assert.ok(link.href.startsWith('https://'), `External study link must use https://: ${link.href}`);
      new URL(link.href);
    }
  }
}

const indexBody = indexHtml.slice(indexHtml.indexOf('<main>'), indexHtml.indexOf('</main>'));
const indexVisibleText = indexBody.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
assert.ok(
  !/#\d{2,}|\bConjecture\b/i.test(indexVisibleText),
  'index.html visible fallback must not contain bare conjecture numbers or "Conjecture" jargon',
);
assert.ok(
  !studyJargonRe.test(indexVisibleText),
  'index.html visible fallback must not contain unexplained study acronyms',
);

console.log(
  JSON.stringify(
    {
      status: 'PASS',
      projects: idMatches.length,
      liveTools: liveLinks.length,
      aiExplorerModules: AI_PAPER_MODULES.length,
      catalogAllCount: allCatalog.length,
      biologyCheckCards: CONJECTURE_STUDIES.length,
      tiers: tierCounts,
      domains: domainCounts,
      projectLinksVerified: allProjectLinks.length,
      requiredUrlsVerified: requiredUrls.length,
      hygieneFilesChecked: sourceFiles.length,
    },
    null,
    2,
  ),
);
