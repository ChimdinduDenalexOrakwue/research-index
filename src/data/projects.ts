export type DomainId = 'all' | 'biology' | 'quantum' | 'materials';

export type ProjectDomain = Exclude<DomainId, 'all'>;

export type MarkId = 'thermoab' | 'qldpc' | 'thermorna' | 'thermoidp' | 'solidstate';

export type LinkKind = 'live' | 'paper' | 'pypi' | 'github';

export interface ProjectLink {
  label: string;
  href: string;
  kind: LinkKind;
}

export interface PopoverSpec {
  header: string;
  body: string;
  metaLabel?: string;
  metaValue?: string;
}

export interface ProjectItem {
  index: string;
  id: string;
  title: string;
  titleSubscript?: { prefix: string; sub: string; suffix: string };
  host?: string;
  tier: 'flagship' | 'catalog';
  mark?: MarkId;
  domain: ProjectDomain;
  domainLabel: string;
  statusBadge?: 'Partial';
  summary: string;
  metricPrimary: string;
  metricDetail?: string;
  popover: PopoverSpec;
  links: readonly ProjectLink[];
}

export interface HeroStat {
  value: string;
  label: string;
  mobileLabel?: string;
  accent?: 'pine';
  popover?: PopoverSpec;
}

export interface DomainTabSpec {
  id: DomainId;
  label: string;
  count: number;
}

export const AUTHOR_NAME = 'Denalex Orakwue';
export const AUTHOR_LEGAL_NAME = 'Chimdindu Denalex Orakwue';

export const EXTERNAL_PROFILES = {
  orcid: 'https://orcid.org/0009-0003-9851-042X',
  github: 'https://github.com/ChimdinduDenalexOrakwue',
  pypi: 'https://pypi.org/user/DenalexOrakwue/',
  zenodo:
    'https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A0009-0003-9851-042X',
  x: 'https://x.com/denalexorakwue',
} as const;

export const HERO_STATS: readonly HeroStat[] = [
  {
    value: '4',
    label: 'Live Tools',
  },
  {
    value: '8',
    label: 'Preprints',
  },
  {
    value: '5',
    label: 'PyPI / Rust Packages',
    mobileLabel: 'PyPI / Rust',
  },
  {
    value: '100%',
    label: 'Reproducible',
    accent: 'pine',
    popover: {
      header: 'VERIFICATION STANDARD',
      body: 'Every project ships with standalone verification scripts, pinned datasets, machine-checked Lean 4 proofs or dual exact solver certificates, and zero proprietary data dependencies.',
      metaLabel: 'License',
      metaValue: 'MIT · Open source',
    },
  },
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    index: '01',
    id: 'thermoab',
    title: 'ThermoAb',
    host: 'thermoab.dev',
    tier: 'flagship',
    mark: 'thermoab',
    domain: 'biology',
    domainLabel: 'Biology & Medicine',
    summary:
      'Predicts whether antibody medicines stay smooth in a syringe or clump together from sequence and 3D shape, using first-principles electrostatics without training on assay data.',
    metricPrimary: '+0.55 zero-shot ρ',
    metricDetail: '#1 on GDPa1 clinical clumping',
    popover: {
      header: 'THERMOAB · GDPA1 BENCHMARK',
      body: 'GDPa1 · AC-SINS (n = 242): Zero-shot 3D axial dipole & surface physics reaches Spearman ρ = +0.5518 (95% CI [+0.458, +0.636]), surpassing all 17 trained official baselines.',
      metaLabel: 'DOI · PyPI',
      metaValue: '10.5281/zenodo.24727881 · thermoab',
    },
    links: [
      { label: 'Try live ↗', href: 'https://thermoab.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24727881', kind: 'paper' },
      { label: 'PyPI', href: 'https://pypi.org/project/thermoab/', kind: 'pypi' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/thermoab', kind: 'github' },
    ],
  },
  {
    index: '02',
    id: 'qldpc',
    title: 'Quantum LDPC Codes',
    host: 'qldpc-codes.pages.dev',
    tier: 'flagship',
    mark: 'qldpc',
    domain: 'quantum',
    domainLabel: 'Quantum & Math',
    summary:
      'Discovers compact error-correcting codes that protect logical qubits with far fewer physical qubits, verified with independent exact mathematical certificates.',
    metricPrimary: '20/20 Pareto',
    metricDetail: '[[240, 16, 14]] · 9.9× lower LER',
    popover: {
      header: 'QLDPC · DUAL EXACT CERTIFICATES',
      body: '20 mutually Pareto-optimal CSS qLDPC codes (w ∈ {6, 7, 8}, n ≤ 280), 100% dual-certified exact by SciPy HiGHS MILP and independent C++20 branch-and-bound; 18/20 undominated vs all 379 published 2021–2026 codes.',
      metaLabel: 'DOI',
      metaValue: '10.5281/zenodo.24727879',
    },
    links: [
      { label: 'Try live ↗', href: 'https://qldpc-codes.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24727879', kind: 'paper' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/qldpc-codes', kind: 'github' },
    ],
  },
  {
    index: '03',
    id: 'thermorna',
    title: 'ThermoRNA',
    host: 'thermorna.com',
    tier: 'flagship',
    mark: 'thermorna',
    domain: 'biology',
    domainLabel: 'Biology & Medicine',
    summary:
      'Designs fragile mRNA strands to fold more tightly against water damage so vaccines and therapies survive longer without changing the encoded protein.',
    metricPrimary: '1.38× shelf life',
    metricDetail: 'r = 0.77 wet-lab mRNA transfer',
    popover: {
      header: 'THERMORNA · RUST THERMODYNAMICS',
      body: 'Pure-Rust Turner-2004 McCaskill engine (r = 0.9998 vs ViennaRNA) cutting OpenVaccine OOD error by 44% (0.2415 MCRMSE) and leading zero-shot wet-lab PERSIST-seq half-life transfer (r = 0.7739, n = 193) with 1.38× 50°C hEPO shelf-life gain.',
      metaLabel: 'DOI · PyPI',
      metaValue: '10.5281/zenodo.24733470 · thermorna',
    },
    links: [
      { label: 'Try live ↗', href: 'https://thermorna.com', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24733470', kind: 'paper' },
      { label: 'PyPI', href: 'https://pypi.org/project/thermorna/', kind: 'pypi' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/thermorna', kind: 'github' },
    ],
  },
  {
    index: '04',
    id: 'thermoidp',
    title: 'ThermoIDP',
    host: 'thermoidp.com',
    tier: 'flagship',
    mark: 'thermoidp',
    domain: 'biology',
    domainLabel: 'Biology & Medicine',
    summary:
      'Scores mutations in shape-shifting proteins linked to neurodegeneration, spotting which changes trigger sticky amyloid fibers and lifting top protein AI models.',
    metricPrimary: '0.57 amyloid |ρ|',
    metricDetail: '#1 of 97 · 6/6 AI models lifted',
    popover: {
      header: 'THERMOIDP · PROTEINGYM V1.3',
      body: 'Evaluated across all 217 ProteinGym v1.3 datasets (2.47M mutations): #1 of 97 models on amyloid nucleation (mean |ρ| = 0.5706) and improves 6/6 top AI baselines (+5.5σ on ESMC-600M) via AlphaFold pLDDT gating.',
      metaLabel: 'DOI · PyPI',
      metaValue: '10.5281/zenodo.24708775 · thermoidp',
    },
    links: [
      { label: 'Try live ↗', href: 'https://thermoidp.com', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24708775', kind: 'paper' },
      { label: 'PyPI', href: 'https://pypi.org/project/thermoidp/', kind: 'pypi' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/thermoidp', kind: 'github' },
    ],
  },
  {
    index: '05',
    id: 'solid-electrolytes',
    title: 'Solid-State Battery Electrolytes',
    tier: 'catalog',
    mark: 'solidstate',
    domain: 'materials',
    domainLabel: 'Materials & Systems',
    summary:
      'Maps open lithium pathways inside crystal structures to identify air-stable, sulfide-free solid battery materials that generalize to unseen crystal families.',
    metricPrimary: '305-Candidate Atlas',
    popover: {
      header: 'SOLID-STATE ELECTROLYTES · OBELIX OOD',
      body: 'Rust 3D disorder-aware BVSE + exact Z³ periodic percolation fused with CHGNet & MACE-MP-0. Achieves R² = +0.243 on strict OBELiX Prototype-OOD (n = 285, p = 0.0002 vs CGCNN/Magpie/MLIPs) and screens 534 H₂S-free DFT crystals into a 305-candidate air-stable atlas.',
      metaLabel: 'DOI',
      metaValue: '10.5281/zenodo.24733472',
    },
    links: [
      { label: 'Atlas ↗', href: 'https://solid-electrolytes.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24733472', kind: 'paper' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/solid-electrolytes', kind: 'github' },
    ],
  },
  {
    index: '06',
    id: 'openadmet',
    title: 'OpenADMET',
    tier: 'catalog',
    domain: 'biology',
    domainLabel: 'Biology & Medicine',
    summary:
      'Predicts drug safety, liver toxicity, and metabolism across 29 lab tests after auditing out hidden chemical duplicates that inflate standard benchmarks.',
    metricPrimary: '0/0/0 leak-free · 28/29',
    popover: {
      header: 'OPENADMET · ZERO-LEAKAGE BENCHMARK',
      body: '5-pillar physics + GFN2-xTB quantum reactivity + AutoDock Vina cryo-EM/X-ray docking (7,505 docks) + zero-label foundation models. Verified 0/0/0 (canonical / connectivity / InChIKey-14) train-test overlap across all 17 suites (29 endpoints), beating Morgan LGBM on 28/29 and MapLight on 27/29.',
      metaLabel: 'DOI',
      metaValue: '10.5281/zenodo.24733474',
    },
    links: [
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24733474', kind: 'paper' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/openadmet-physics', kind: 'github' },
    ],
  },
  {
    index: '07',
    id: 'bbb-kpuu',
    title: 'Blood-Brain Barrier (BBB K_p,uu)',
    titleSubscript: { prefix: 'Blood-Brain Barrier (BBB K', sub: 'p,uu', suffix: ')' },
    tier: 'catalog',
    domain: 'biology',
    domainLabel: 'Biology & Medicine',
    statusBadge: 'Partial',
    summary:
      'Estimates how much free drug crosses into brain tissue under strict unseen-molecule splits; active biological efflux pumps still limit pure chemistry accuracy.',
    metricPrimary: 'R² = 0.504 · 70.3% in 3×',
    popover: {
      header: 'BBB K_P,UU · HONEST PARTIAL STATUS',
      body: 'Honest Partial status: Under strict ECFP4 Tanimoto ≤ 0.40 nested CV on WT Rat (N = 663, zero B3DB/logBB), 6-paradigm physics + 8-solvent GFN2-xTB + cryo-EM P-gp/BCRP docking reaches R² = 0.5039 (RMSE 0.4768, 70.3% within 3×) — short of the simultaneous R² ≥ 0.52 & RMSE ≤ 0.42 graduation bar.',
      metaLabel: 'Repository',
      metaValue: 'alzh-unsolved-solutions / bbb_kpuu_v2',
    },
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/bbb_kpuu_v2',
        kind: 'github',
      },
    ],
  },
  {
    index: '08',
    id: 'huntington-kinetics',
    title: "Huntington's Somatic DNA Kinetics",
    tier: 'catalog',
    domain: 'biology',
    domainLabel: 'Biology & Medicine',
    summary:
      'Proves what can and cannot be inferred about DNA repeat expansion and neuron loss from clinical snapshots, fully machine-checked in Lean 4.',
    metricPrimary: '36 Lean 4 theorems',
    popover: {
      header: "HUNTINGTON'S KINETICS · LEAN 4",
      body: 'Complete mathematical identifiability and Fisher-information theory for pure birth-with-killing somatic CAG repeat expansion & neuronal loss. All 36 core theorems machine-verified with 0 sorry in 5,360 lines of Lean 4 (standard axioms only).',
      metaLabel: 'DOI',
      metaValue: '10.5281/zenodo.24708716',
    },
    links: [
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24708716', kind: 'paper' },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/huntington-somatic-cag-kinetics',
        kind: 'github',
      },
    ],
  },
  {
    index: '09',
    id: 'exact-decode-kernels',
    title: 'Hardware-Exact AI Inference Kernels',
    tier: 'catalog',
    domain: 'materials',
    domainLabel: 'Materials & Systems',
    summary:
      'Fuses language-model memory steps into custom GPU kernels for NVIDIA and Apple Silicon that hit measured hardware memory ceilings with exact numerical parity.',
    metricPrimary: '100.3% T4 · 102.4% M4 Max',
    popover: {
      header: 'EXACT DECODE KERNELS · TRITON & METAL',
      body: 'Three fused GPU kernels (RMSNorm+RoPE+INT8 KV scatter, Split-KV INT8 GQA decode, W4A16 SwiGLU GEMV) in Triton/CUDA and native Apple Metal 3.1. Reaches 100.3% empirical STREAM on NVIDIA Tesla T4 (242.8 GB/s) and 102.4% STREAM on Apple M4 Max (394.8 GB/s) with 24/24 FP64 edge-shape parity.',
      metaLabel: 'Repository',
      metaValue: 'ChimdinduDenalexOrakwue/exact-decode-kernels',
    },
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/exact-decode-kernels',
        kind: 'github',
      },
    ],
  },
  {
    index: '10',
    id: 'dna-storage',
    title: 'Combinatorial DNA Storage Certificates',
    tier: 'catalog',
    domain: 'quantum',
    domainLabel: 'Quantum & Math',
    summary:
      'Establishes tighter mathematical capacity bounds and new code constructions for storing digital files reliably inside DNA strands prone to deletion errors.',
    metricPrimary: 'D₄(6,2) ≤ 30 · 10 optima',
    popover: {
      header: 'DNA STORAGE · VERIFIED DUAL BOUNDS',
      body: "Proves D₄(6,2) ≤ 30 and D₄(7,2) ≤ 86 via verified Cholesky–Gershgorin SDP/Schrijver θ' certificates, sets DNA two-deletion records D₄(8..10, 2) ≥ 162, 436, 1,148, and certifies 10 exact Universal Hitting Set optima + 26 rational Farkas duals.",
      metaLabel: 'DOI',
      metaValue: '10.5281/zenodo.24711885',
    },
    links: [
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24711885', kind: 'paper' },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions',
        kind: 'github',
      },
    ],
  },
  {
    index: '11',
    id: 'lefttosolve',
    title: 'LeftToSolve Formal Math Proofs',
    tier: 'catalog',
    domain: 'quantum',
    domainLabel: 'Quantum & Math',
    summary:
      'Sixteen formal proofs and counterexamples across number theory, combinatorics, and geometry, verified line-by-line by the Lean 4 proof assistant.',
    metricPrimary: '16 Lean 4 proofs · 924 pts',
    popover: {
      header: 'LEFTTOSOLVE · FORMAL VERIFICATION',
      body: '16 machine-checked Lean 4 proofs and disproofs totaling 924 points across number theory, combinatorics, and geometry (9 merged in Wave 1 + 7 verified in Wave 2), verified strictly under [propext, Classical.choice, Quot.sound] with zero sorry.',
      metaLabel: 'Repository',
      metaValue: 'ChimdinduDenalexOrakwue/open-math-agents',
    },
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/open-math-agents',
        kind: 'github',
      },
    ],
  },
];

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.tier === 'flagship');
export const CATALOG_ONLY_PROJECTS = PROJECTS.filter((p) => p.tier === 'catalog');

export const DOMAIN_TABS: readonly DomainTabSpec[] = [
  { id: 'all', label: 'All (11)', count: PROJECTS.length },
  {
    id: 'biology',
    label: 'Biology & Medicine',
    count: PROJECTS.filter((p) => p.domain === 'biology').length,
  },
  {
    id: 'quantum',
    label: 'Quantum & Math',
    count: PROJECTS.filter((p) => p.domain === 'quantum').length,
  },
  {
    id: 'materials',
    label: 'Materials & Systems',
    count: PROJECTS.filter((p) => p.domain === 'materials').length,
  },
];

export function filterCatalogProjects(domain: DomainId): readonly ProjectItem[] {
  if (domain === 'all') {
    return CATALOG_ONLY_PROJECTS;
  }
  return PROJECTS.filter((p) => p.domain === domain);
}
