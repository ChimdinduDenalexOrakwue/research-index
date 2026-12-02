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
    value: '5',
    label: 'Live Tools',
  },
  {
    value: '8',
    label: 'Preprints',
  },
  {
    value: '7',
    label: 'PyPI / Rust Packages',
    mobileLabel: 'PyPI / Rust',
  },
  {
    value: '100%',
    label: 'Reproducible',
    accent: 'pine',
    popover: {
      header: 'VERIFICATION STANDARD',
      body: 'Every project ships with standalone verification scripts, pinned datasets, machine-checked Lean 4 proofs or exact results confirmed by two independent solvers, and zero proprietary data dependencies.',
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
    metricDetail: '#1 on 242 clinical antibodies',
    popover: {
      header: 'THERMOAB · CLINICAL ANTIBODIES',
      body: 'GDPa1 clinical antibody benchmark (AC-SINS self-association assay, n = 242): Zero-shot 3D axial dipole & surface physics reaches Spearman ρ = +0.5518 (95% CI [+0.458, +0.636]), surpassing all 17 trained official baselines.',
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
    metricPrimary: '20 certified codes',
    metricDetail: '16 logical qubits · 9.9× lower error',
    popover: {
      header: 'QLDPC · EXACT DISTANCE CERTIFICATES',
      body: '20 mutually Pareto-optimal Calderbank–Shor–Steane (CSS) qLDPC codes (w ∈ {6, 7, 8}, n ≤ 280), independently proven exact by SciPy HiGHS MILP and C++20 branch-and-bound: 9/20 novel exact-frontier (+ 2 known equiv.) vs. 572 curated 2021–2026 baselines (19 papers; 22,546+ surveyed); [[240, 16, 14]] achieves 9.9× lower logical error rate (LER) than IBM Gross at p = 5%.',
      metaLabel: 'DOI',
      metaValue: '10.5281/zenodo.24727878',
    },
    links: [
      { label: 'Try live ↗', href: 'https://qldpc-codes.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24727878', kind: 'paper' },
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
      body: 'Pure-Rust Turner-2004 McCaskill folding engine (r = 0.9998 vs. ViennaRNA) cutting held-out OpenVaccine degradation error by 44% (0.2415 mean columnwise RMSE) and leading direct wet-lab PERSIST-seq half-life transfer (r = 0.7739, n = 193) with 1.38× 50°C human EPO (hEPO) shelf-life gain.',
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
      'Scores mutations in shape-shifting proteins linked to neurodegeneration, spotting which changes trigger sticky amyloid fibers and improving top protein AI models.',
    metricPrimary: '0.57 amyloid |ρ|',
    metricDetail: '#1 of 97 · boosts 6/6 AI models',
    popover: {
      header: 'THERMOIDP · PROTEINGYM V1.3',
      body: 'Evaluated across all 217 ProteinGym v1.3 datasets (2.47M mutations): #1 of 97 models on amyloid nucleation (mean |ρ| = 0.5706) and improves all 6 tested protein AI models (+5.5σ bootstrap gain on ESMC-600M) by applying physics only on low-confidence (AlphaFold pLDDT < 75) flexible regions.',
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
      header: 'SOLID-STATE ELECTROLYTES · UNSEEN STRUCTURES',
      body: 'Pure-Rust 3D disorder-aware Bond-Valence Site Energy (BVSE) crystal-lattice percolation fused with CHGNet & MACE-MP-0 interatomic potentials. Holds R² = +0.243 on unseen OBELiX crystal families (n = 285, p = 0.0002 vs. CGCNN/Magpie/MLIPs) and screens 534 H₂S-free DFT crystals into a 305-candidate air-stable atlas.',
      metaLabel: 'DOI · PyPI',
      metaValue: '10.5281/zenodo.24733472 · solid-electrolytes',
    },
    links: [
      { label: 'Atlas ↗', href: 'https://solid-electrolytes.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24733472', kind: 'paper' },
      { label: 'PyPI', href: 'https://pypi.org/project/solid-electrolytes/', kind: 'pypi' },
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
    metricPrimary: 'Beats baselines on 28/29',
    popover: {
      header: 'OPENADMET · DRUG SAFETY & METABOLISM',
      body: 'Combines physical descriptors, GFN2-xTB quantum reactivity, AutoDock Vina protein docking (7,505 complexes), and pretrained molecular embeddings. Evaluated under strict deduplicated train/test splits (zero identical molecules, connectivity matches, or tautomers across 17 datasets, 29 endpoints), outperforming Morgan LGBM on 28/29 and MapLight on 27/29.',
      metaLabel: 'DOI · PyPI',
      metaValue: '10.5281/zenodo.24733474 · openadmet-physics',
    },
    links: [
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24733474', kind: 'paper' },
      { label: 'PyPI', href: 'https://pypi.org/project/openadmet-physics/', kind: 'pypi' },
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
      'Estimates unbound brain-to-plasma drug exposure (Kp,uu) under strict unseen-molecule splits; active biological efflux pumps still limit pure chemistry accuracy.',
    metricPrimary: 'R² = 0.504 · 70.3% in 3-fold',
    popover: {
      header: 'BLOOD–BRAIN BARRIER (Kp,uu) · CURRENT LIMITS',
      body: 'Evaluated on strictly dissimilar molecules (ECFP4 Tanimoto ≤ 0.40 nested CV, wild-type rat unbound brain-to-plasma ratio Kp,uu, N = 663; excludes total-brain logBB datasets). Multi-scale physical descriptors, 8-solvent GFN2-xTB quantum chemistry, and P-gp/BCRP efflux-transporter docking reach R² = 0.504 (RMSE 0.477, 70.3% within 3-fold error) — still below our target accuracy threshold (R² ≥ 0.52, RMSE ≤ 0.42) due to active efflux biology.',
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
      body: 'Complete mathematical identifiability and Fisher-information theory for pure birth-with-killing somatic CAG repeat expansion & neuronal loss. All 36 core theorems machine-verified in 5,360 lines of Lean 4 using only standard axioms (no unproven placeholders).',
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
    title: 'Memory-Roofline GPU Inference Kernels',
    tier: 'catalog',
    domain: 'materials',
    domainLabel: 'Materials & Systems',
    summary:
      'Fuses language-model memory steps into custom GPU kernels for NVIDIA and Apple Silicon that saturate measured hardware memory bandwidth with FP64-verified accuracy.',
    metricPrimary: '100% STREAM BW · T4 & M4',
    popover: {
      header: 'GPU DECODE KERNELS · TRITON & METAL',
      body: 'Three fused GPU kernels (RMSNorm+RoPE+INT8 KV scatter, Split-KV INT8 GQA decode, W4A16 SwiGLU GEMV) in Triton/CUDA and native Apple Metal 3.1. Reaches 100.3% of measured STREAM Triad memory bandwidth on NVIDIA Tesla T4 (242.8 GB/s) and 102.4% on Apple M4 Max (394.8 GB/s), matching FP64 reference outputs across all 24 edge-case tensor shapes.',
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
    title: 'DNA Storage & Deletion Bounds',
    tier: 'catalog',
    domain: 'quantum',
    domainLabel: 'Quantum & Math',
    summary:
      'Establishes tighter mathematical capacity bounds and new code constructions for storing digital files reliably inside DNA strands prone to deletion errors.',
    metricPrimary: 'New DNA bounds · 10 optima',
    popover: {
      header: 'DNA STORAGE · VERIFIED DUAL BOUNDS',
      body: "Tightens maximum 4-letter DNA two-deletion code bounds to D₄(6,2) ≤ 30 (length 6) and D₄(7,2) ≤ 86 (length 7) via verified semidefinite-programming (Schrijver θ′) certificates, sets new construction lower bounds for lengths 8–10 (162, 436, 1,148 codewords), and certifies 10 exact Universal Hitting Set optima with 26 rational dual proofs.",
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
    metricPrimary: '16 complete Lean 4 proofs',
    popover: {
      header: 'LEFTTOSOLVE · FORMAL VERIFICATION',
      body: '16 complete, machine-checked Lean 4 proofs and counterexamples (924 benchmark points across 16 formalized proofs on the LeftToSolve open-problem benchmark covering number theory, combinatorics, and geometry; 9 merged, 7 open) — verified strictly under standard axioms with no unproven gaps.',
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
