export type DomainId = 'all' | 'biology' | 'quantum' | 'materials';

export type ProjectDomain = Exclude<DomainId, 'all'>;

export type MarkId = 'thermoab' | 'qldpc' | 'thermorna' | 'thermoidp' | 'solidstate';

export type LinkKind = 'live' | 'paper' | 'pypi' | 'github' | 'release';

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
  licenseLabel: string;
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
    value: 'Open',
    label: 'Artifacts & Licenses',
    mobileLabel: 'Artifacts & Licenses',
    accent: 'pine',
    popover: {
      header: 'PER-PROJECT ARTIFACTS & LICENSES',
      body: 'Verification scope is documented per project — replayable scripts, versioned GitHub Release checkpoints/dual certificates, two-solver proofs, or Lean 4 formalizations. Modeled in-silico outputs are separated from wet-lab assays, and BBB K_p,uu is marked in progress.',
      metaLabel: 'Licenses',
      metaValue: 'MIT (core repos) · Apache-2.0 (LeftToSolve) · CC-BY 4.0 (Zenodo)',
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
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Predicts antibody colloidal self-interaction (measured via gold-nanoparticle plasmon spectral shift) from sequence and 3D shape, using unfitted electrostatics and nested-CV language-model blending.',
    metricPrimary: '+0.5518 composite ρ',
    metricDetail: 'beats 13 reporting baselines',
    popover: {
      header: 'THERMOAB · CLINICAL ANTIBODIES',
      body: 'GDPa1 clinical antibody benchmark (AC-SINS gold-nanoparticle plasmon spectral shift Δλ_max measuring colloidal self-interaction, n = 242): composite ThermoAb-ZS (3D) reaches Spearman ρ = +0.5518 (95% CI [+0.458, +0.636]), surpassing all 13 reporting official comparators (of 17 total; AbLang2 +0.5344; raw 3D dipole alone is +0.5095). Nested-CV Fv-only blending hits 5-assay mean ρ = 0.4561 (Full-IgG 0.4938); strict <90% Needleman–Wunsch transfer holds on GDPa1-disjoint (n = 105) and Jain 2024 (n = 37).',
      metaLabel: 'Concept DOI · License',
      metaValue: '10.5281/zenodo.24727880 (CC-BY 4.0) · MIT',
    },
    links: [
      { label: 'Try live ↗', href: 'https://thermoab.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24727880', kind: 'paper' },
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
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Publishes 20 compact quantum error-correcting codes with exact minimum distances proved independently by two solvers, reconciled against 826 public baselines.',
    metricPrimary: '20 exact-proved codes',
    metricDetail: '4/20 vs papers · 7.4× vs Gross (5%)',
    popover: {
      header: 'QLDPC · TWO-TIER RECONCILIATION',
      body: '20 mutually Pareto-optimal CSS qLDPC codes (w ∈ {6, 7, 8}, n ≤ 280), exact-proved by SciPy HiGHS MILP and C++20 branch-and-bound. Reconciled against 826 public baselines (n ≤ 300, 6 ≤ w ≤ 8, k ≥ 2, d ≥ 2): vs. 20 papers (584 entries from 22,546+ surveyed), 4/20 strictly undominated; vs. all 826 incl. qecchallenge.com, live 3-colored Tanner-graph isomorphism verifies 4/4 ties (1 non-isomorphic tie w = 7 [[150, 33, 6]] + 3 isomorphic ties). Code-capacity BP-OSD at 5% simulated noise: [[240, 16, 14]] logs 10/10,000 vs. 74/10,000 block failures for IBM Gross (7.4× block / 9.9× per-logical).',
      metaLabel: 'Concept DOI · License',
      metaValue: '10.5281/zenodo.24727878 (CC-BY 4.0) · MIT',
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
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Designs synonymous mRNA sequences for benign human therapeutic proteins to shield water-vulnerable loops in thermal folding models without changing the encoded protein.',
    metricPrimary: '1.11–1.38× modeled (50°C)',
    metricDetail: 'r = 0.77 wet-lab transfer',
    popover: {
      header: 'THERMORNA · RUST THERMODYNAMICS',
      body: 'Pure-Rust Turner-2004 McCaskill engine (r = 0.9998 vs. ViennaRNA, ≤ 1.42×10⁻¹⁴ prob. error). Wet-lab benchmarks: cuts OpenVaccine-107 cluster-OOD error 44.0% (0.2415 MCRMSE across 238 test RNAs / 89 clusters; capacity-matched ablation isolates 37°C physics) and leads PERSIST-seq amplicon degradation rate zero-shot transfer (r = 0.7739, n = 193). Modeled 50°C estimates (in silico, wet-lab validation needed): 1.11–1.38× across 5 benign proteins (hEPO, eGFP, Firefly Luciferase, hFIX, 4,440-nt Human CFTR; 1.64× eGFP vs. ModernaRef).',
      metaLabel: 'Concept DOI · Release · License',
      metaValue: '10.5281/zenodo.24733469 (CC-BY 4.0) · v0.1.0-checkpoints · MIT',
    },
    links: [
      { label: 'Try live ↗', href: 'https://thermorna.com', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24733469', kind: 'paper' },
      { label: 'PyPI', href: 'https://pypi.org/project/thermorna/', kind: 'pypi' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/thermorna', kind: 'github' },
      {
        label: 'Release',
        href: 'https://github.com/ChimdinduDenalexOrakwue/thermorna/releases/tag/v0.1.0-checkpoints',
        kind: 'release',
      },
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
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Scores mutations in shape-shifting proteins linked to neurodegeneration, spotting sticky amyloid risks and complementing protein AI models on low-confidence regions.',
    metricPrimary: '0.57 amyloid |ρ|',
    metricDetail: '#1 of 97 (3-assay) · 6/6 AI lifts',
    popover: {
      header: 'THERMOIDP · PROTEINGYM V1.3',
      body: 'All 217 ProteinGym v1.3 assays (2.47M variants): #1 of 97 models strictly on the 3-assay amyloid nucleation subset (mean |ρ| = 0.5706 with CALVADOS-2; 0.5382 additive). Ungated +0.2z fusion boosts ESMC-600M by +0.0107 (5.5σ, 161/217 wins); pLDDT-gated fusion (< 75 AF2 confidence) gives positive point gains on 6/6 models (ESMC-600M +0.00085; exact deterministic grouped CIs via compute_gated_fusion_cis.py across 6/6 records on v0.1.0-eval-artifacts: 3/6 CIs > 0, 3/6 cross zero incl. #2 VenusREM, ProSST-2048, VespaG).',
      metaLabel: 'Concept DOI · Release · License',
      metaValue: '10.5281/zenodo.24708774 (CC-BY 4.0) · v0.1.0-eval-artifacts · MIT',
    },
    links: [
      { label: 'Try live ↗', href: 'https://thermoidp.com', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24708774', kind: 'paper' },
      { label: 'PyPI', href: 'https://pypi.org/project/thermoidp/', kind: 'pypi' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/thermoidp', kind: 'github' },
      {
        label: 'Release',
        href: 'https://github.com/ChimdinduDenalexOrakwue/thermoidp/releases/tag/v0.1.0-eval-artifacts',
        kind: 'release',
      },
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
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Maps 3D lithium pathways inside crystal structures to computationally screen 305 non-sulfide solid battery candidates that generalize to unseen crystal families.',
    metricPrimary: '305 screened candidates',
    popover: {
      header: 'SOLID-STATE ELECTROLYTES · UNSEEN STRUCTURES',
      body: 'Pure-Rust 3D disorder-aware BVSE percolation fused with CHGNet & MACE-MP-0. Unseen OBELiX prototypes (n = 285): Physics-Only holds R² = +0.243 and Physics–MLIP Fusion holds R² = +0.221 (p = 0.0002 vs. negative ML/GNN/MLIP baselines; StructureMatcher analogue sensitivity R² = +0.203 / +0.195); conflict-free E_a OOD (n = 167, 0 SG/ICSD/σ conflicts): Fusion 0.179 eV MAE, ρ = +0.728, R² = +0.328 (p ≤ 0.0016, grouped p ≤ 0.0100; standalone Physics-Only p ≤ 0.0084, grouped p ≤ 0.0272). Chemsys-OOD Fusion beats physics alone at two-sided p = 0.030 (grouped p = 0.074). Screens 534 H₂S-free DFT crystals into 305 computationally screened non-sulfide candidates (estimated handling tiers: 124 ambient-air, 95 dry-room, 86 inert).',
      metaLabel: 'Concept DOI · PyPI · License',
      metaValue: '10.5281/zenodo.24733471 (CC-BY 4.0) · solid-electrolytes · MIT',
    },
    links: [
      { label: 'Atlas ↗', href: 'https://solid-electrolytes.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24733471', kind: 'paper' },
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
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Predicts drug metabolism and toxicity across 29 lab tests after auditing hidden tautomer and charge-state overlaps from public chemical benchmarks.',
    metricPrimary: '28/29 wins · 10/10 TDC',
    popover: {
      header: 'OPENADMET · DRUG SAFETY & METABOLISM',
      body: '17 suites (29 endpoints, incl. retrospective evaluations on originally blinded OpenADMET test partitions) after excising 143 TDC overlaps incl. 67 Stage-3 rows (59 global InChIKey-14 keys; 0/67 heavy-atom mismatches). Primary transductive SVD vs. strictly fold-local tabular sensitivity (29/29 NPZs on v0.1.0-tdc-5seed; dir-norm median +0.0004 [20/29], raw median −0.0003; fold-local Hill+SVD CYP MAE 0.6655 vs. 0.6661); unit-weight putative TDI negatives + measured-only ablation (0.3263 → 0.2266). Beats Morgan/CheMeleon/MapLight/MLP on 28/28/27/23 of 29 (13/13 Morgan curated TDC wins, 11/13 sig; Holm-116: 18/12/9/11). Unmodified 5-seed PyTDC (10/22 tasks, 10/10 vs. MapLight): hERG 0.863 ± 0.011 (0.0113) vs. clean_trva 0.871 ± 0.007 (p = 0.1875, observed positive shift).',
      metaLabel: 'Concept DOI · Release · License',
      metaValue: '10.5281/zenodo.24733473 (CC-BY 4.0) · v0.1.0-tdc-5seed · MIT',
    },
    links: [
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24733473', kind: 'paper' },
      { label: 'PyPI', href: 'https://pypi.org/project/openadmet-physics/', kind: 'pypi' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/openadmet-physics', kind: 'github' },
      {
        label: 'Release',
        href: 'https://github.com/ChimdinduDenalexOrakwue/openadmet-physics/releases/tag/v0.1.0-tdc-5seed',
        kind: 'release',
      },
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
    licenseLabel: 'MIT',
    statusBadge: 'Partial',
    summary:
      'Estimates unbound brain-to-plasma drug exposure (Kp,uu) under strict unseen-molecule splits; active biological efflux pumps still limit pure chemistry accuracy.',
    metricPrimary: 'R² = 0.504 · 70.3% in 3-fold',
    popover: {
      header: 'BLOOD–BRAIN BARRIER (Kp,uu) · CURRENT LIMITS',
      body: 'Evaluated on strictly dissimilar molecules (ECFP4 Tanimoto ≤ 0.40 nested CV, wild-type rat unbound brain-to-plasma ratio Kp,uu, N = 663; excludes total-brain logBB datasets). Multi-scale physical descriptors, 8-solvent GFN2-xTB quantum chemistry, and P-gp/BCRP efflux-transporter docking reach R² = 0.504 (RMSE 0.477, 70.3% within 3-fold error) — still below our target accuracy threshold (R² ≥ 0.52, RMSE ≤ 0.42) due to active efflux biology.',
      metaLabel: 'Repo · License',
      metaValue: 'alzh-unsolved-solutions/bbb_kpuu_v2 · MIT',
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
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Proves what can and cannot be inferred about DNA repeat expansion and neuron loss from single-timepoint snapshots, machine-checked in Lean 4 with simulated illustrations.',
    metricPrimary: '36 Lean 4 theorems',
    popover: {
      header: "HUNTINGTON'S KINETICS · LEAN 4",
      body: 'Identifiability and Fisher-information theory for pure birth-with-killing somatic CAG repeat expansion & neuronal loss, illustrated with a simulated 5-allele mechanistic cohort (example alleles & ages, no patient data). All 36 core theorems machine-verified in 5,360 lines of Lean 4 with no unproven placeholders (zero sorry) using only standard axioms.',
      metaLabel: 'Concept DOI · License',
      metaValue: '10.5281/zenodo.24708715 (CC-BY 4.0) · MIT',
    },
    links: [
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24708715', kind: 'paper' },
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
    licenseLabel: 'MIT',
    summary:
      'Fuses language-model memory steps into custom GPU kernels for NVIDIA and Apple Silicon that saturate measured hardware memory bandwidth with FP64-verified accuracy.',
    metricPrimary: '100% STREAM BW · T4 & M4',
    popover: {
      header: 'GPU DECODE KERNELS · TRITON & METAL',
      body: 'Three fused GPU kernels (RMSNorm+RoPE+INT8 KV scatter, Split-KV INT8 GQA decode, W4A16 SwiGLU GEMV) in Triton/CUDA and native Apple Metal 3.1. Reaches 100.3% of measured STREAM Triad memory bandwidth on NVIDIA Tesla T4 (242.8 GB/s) and 102.4% on Apple M4 Max (394.8 GB/s), matching FP64 reference outputs across all 24 edge-case tensor shapes.',
      metaLabel: 'Repo · License',
      metaValue: 'ChimdinduDenalexOrakwue/exact-decode-kernels · MIT',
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
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Establishes tighter mathematical capacity bounds and new code constructions for storing digital files reliably inside DNA strands prone to deletion errors.',
    metricPrimary: '134 SDP duals · 10 optima',
    popover: {
      header: 'DNA STORAGE · VERIFIED DUAL BOUNDS',
      body: 'Proves D₄(6,2) ≤ 30 via 133/133 replayable certificates (4 Case-A + all 129 Case-B dual factor matrices), D₄(7,2) ≤ 86 via canonical 10-block Schrijver θ′ dual with conservative Higham forward-error envelopes, and unrestricted LP bound D₄(9,2) ≤ 775; default verifier runs all 244 support-cut checks (229 HiGHS MILPs + 15 exact graph checks). Sets constructive records for lengths 8–10 (162, 436, 1,148) plus 10 exact UHS optima, 26 rational Farkas duals, and exact Cycle+Walk LP baselines (2,7,3) = 44.33 & (4,5,3) = 346.',
      metaLabel: 'Concept DOI · Release · License',
      metaValue: '10.5281/zenodo.24711884 (CC-BY 4.0) · v0.2.0-comb-certificates · MIT',
    },
    links: [
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24711884', kind: 'paper' },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions',
        kind: 'github',
      },
      {
        label: 'Release',
        href: 'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/releases/tag/v0.2.0-comb-certificates',
        kind: 'release',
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
    licenseLabel: 'Apache-2.0',
    summary:
      'Sixteen formal proofs and counterexamples across number theory, combinatorics, and geometry, verified line-by-line by the Lean 4 proof assistant.',
    metricPrimary: '16 complete Lean 4 proofs',
    popover: {
      header: 'LEFTTOSOLVE · FORMAL VERIFICATION',
      body: '16 complete, machine-checked Lean 4 proofs and counterexamples (924 benchmark points across 16 formalized proofs on the LeftToSolve open-problem benchmark covering number theory, combinatorics, and geometry; 9 merged, 7 open) — verified strictly under standard axioms with no unproven gaps.',
      metaLabel: 'Repo · License',
      metaValue: 'ChimdinduDenalexOrakwue/open-math-agents · Apache-2.0',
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
