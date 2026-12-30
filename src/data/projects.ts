import type { LightboxVideo } from '../components/VideoLightbox.tsx';

export type DomainId = 'all' | 'biology' | 'quantum' | 'materials';

export type ProjectDomain = Exclude<DomainId, 'all'>;

export type MarkId = 'thermoab' | 'qldpc' | 'thermorna' | 'thermoidp' | 'solidstate' | 'dualfast';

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

export interface ProjectVideo {
  slug: string;
  title: string;
  duration: string;
  posterSrc: string;
  videoUrl: string;
  captionsSrc: string;
  posterAlt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortLabel?: string;
  host?: string;
  tier: 'featured' | 'catalog';
  mark?: MarkId;
  domain: ProjectDomain;
  domainLabel: string;
  licenseLabel: string;
  statusBadge?: 'Partial';
  summary: string;
  focusLabel: string;
  video?: ProjectVideo;
  popover: PopoverSpec;
  links: readonly ProjectLink[];
}

export interface DomainTabSpec {
  id: DomainId;
  label: string;
}

export const AUTHOR_NAME = 'Denalex Orakwue';
export const AUTHOR_LEGAL_NAME = 'Chimdindu Denalex Orakwue';
export const AI_EXPLORER_URL = 'https://denalex-efficient-learning.pages.dev';
export const AI_EXPLORER_GITHUB_URL =
  'https://github.com/ChimdinduDenalexOrakwue/efficient-learning-lab';

export const EXTERNAL_PROFILES = {
  aiExplorer: AI_EXPLORER_URL,
  orcid: 'https://orcid.org/0009-0003-9851-042X',
  github: 'https://github.com/ChimdinduDenalexOrakwue',
  pypi: 'https://pypi.org/user/DenalexOrakwue/',
  zenodo:
    'https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A0009-0003-9851-042X',
  x: 'https://x.com/denalexorakwue',
} as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'thermoab',
    title: 'ThermoAb',
    host: 'thermoab.dev',
    tier: 'featured',
    mark: 'thermoab',
    domain: 'biology',
    domainLabel: 'Biology',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Models why antibody medicines stay dissolved or clump using 3D water physics and per-antibody uncertainty blending.',
    focusLabel: '3D water physics & uncertainty fusion',
    video: {
      slug: 'thermoab_antibodies',
      title: 'Why Antibodies Clump — and How Physics Keeps Them Separate',
      duration: '3:05',
      posterSrc: '/videos/thermoab_antibodies.jpg',
      videoUrl: '/videos/thermoab_antibodies.mp4?v=db52f6d8',
      captionsSrc: '/videos/thermoab_antibodies.vtt',
      posterAlt: 'Y-shaped antibody structure in water with binding tips and flexible hinge',
    },
    popover: {
      header: 'THERMOAB · ANTIBODY STABILITY & CLUMPING',
      body: 'Antibody medicines fail when molecules stick to each other or unfold during storage. ThermoAb pairs three-dimensional surface charge and water-repelling patch physics with per-antibody uncertainty-weighted blending of physics and machine learning to improve accuracy on unfamiliar sequences while letting you inspect how sequence edits shift stability.',
      metaLabel: 'Paper · License',
      metaValue: 'DOI 10.5281/zenodo.24727880 · MIT',
    },
    links: [
      { label: 'Open ↗', href: 'https://thermoab.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24727880', kind: 'paper' },
      { label: 'PyPI', href: 'https://pypi.org/project/thermoab/', kind: 'pypi' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/thermoab', kind: 'github' },
    ],
  },
  {
    id: 'qldpc',
    title: 'Quantum Error Codes',
    host: 'qldpc-codes.pages.dev',
    tier: 'featured',
    mark: 'qldpc',
    domain: 'quantum',
    domainLabel: 'Quantum & Math',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Designs two-layer quantum error codes with cyclic measurement gates and link-aware optical decoding.',
    focusLabel: 'Two-layer codes, cyclic gates & optical links',
    video: {
      slug: 'qldpc_quantum_codes',
      title: 'Protecting Quantum Bits on Two Flat Circuit Layers',
      duration: '2:48',
      posterSrc: '/videos/qldpc_quantum_codes.jpg',
      videoUrl: '/videos/qldpc_quantum_codes.mp4?v=e0b0e580',
      captionsSrc: '/videos/qldpc_quantum_codes.vtt',
      posterAlt: 'Quantum parity-check graph split across two crossing-free flat circuit layers',
    },
    popover: {
      header: 'QUANTUM ERROR CODES · TWO-LAYER DESIGNS',
      body: 'Quantum bits lose information easily, so error codes spread data across many physical qubits using parity checks. This tool explores compact codes on two crossing-free flat layers, cyclic Floquet measurement loops generating 112,102 certified non-commuting logical gate pairs across all 10 non-Abelian codes, and link-aware optical decoding that cuts errors 2.19× on average (up to 25.1×).',
      metaLabel: 'Paper · License',
      metaValue: 'DOI 10.5281/zenodo.24727878 · MIT',
    },
    links: [
      { label: 'Open ↗', href: 'https://qldpc-codes.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24727878', kind: 'paper' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/qldpc-codes', kind: 'github' },
    ],
  },
  {
    id: 'thermorna',
    title: 'ThermoRNA',
    host: 'thermorna.com',
    tier: 'featured',
    mark: 'thermorna',
    domain: 'biology',
    domainLabel: 'Biology',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary: 'Models how linear and ring-shaped RNA strands fold across temperatures.',
    focusLabel: 'RNA folding & circular rings',
    video: {
      slug: 'thermorna_folding',
      title: 'Why RNA Folds Differently at Fever Temperatures',
      duration: '3:04',
      posterSrc: '/videos/thermorna_folding.jpg',
      videoUrl: '/videos/thermorna_folding.mp4?v=16f643fd',
      captionsSrc: '/videos/thermorna_folding.vtt',
      posterAlt: '3D twisted RNA hairpin with paired letters inside and exposed loop in water',
    },
    popover: {
      header: 'THERMORNA · RNA FOLDING & CIRCULAR RNA',
      body: 'RNA strands fold into paired stems and open loops that control how long genetic messages last inside a cell. ThermoRNA calculates folding energies across temperature changes for both linear strands and closed circular RNAs using exact partition physics.',
      metaLabel: 'Paper · License',
      metaValue: 'DOI 10.5281/zenodo.24733469 · MIT',
    },
    links: [
      { label: 'Open ↗', href: 'https://thermorna.com', kind: 'live' },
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
    id: 'thermoidp',
    title: 'ThermoIDP',
    host: 'thermoidp.com',
    tier: 'featured',
    mark: 'thermoidp',
    domain: 'biology',
    domainLabel: 'Biology',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary: 'Models how flexible proteins form liquid cell droplets or rigid tangles.',
    focusLabel: 'Protein droplets & tangles',
    video: {
      slug: 'thermoidp_droplets',
      title: 'How Shapeless Proteins Form Liquid Droplets — or Rigid Tangles',
      duration: '3:13',
      posterSrc: '/videos/thermoidp_droplets.jpg',
      videoUrl: '/videos/thermoidp_droplets.mp4?v=07d7cee3',
      captionsSrc: '/videos/thermoidp_droplets.vtt',
      posterAlt: 'Flexible disordered protein chains pulled together inside a liquid droplet',
    },
    popover: {
      header: 'THERMOIDP · FLEXIBLE PROTEINS & DROPLETS',
      body: 'Unlike rigid folded proteins, flexible proteins stay loose like strands of yarn in water. Depending on electric charge patterns and sticky patches, those chains either gather into reversible liquid droplets or lock into harmful tangles. ThermoIDP simulates how mutations shift that balance.',
      metaLabel: 'Paper · License',
      metaValue: 'DOI 10.5281/zenodo.24708774 · MIT',
    },
    links: [
      { label: 'Open ↗', href: 'https://thermoidp.com', kind: 'live' },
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
    id: 'solid-electrolytes',
    title: 'Solid-State Battery Electrolytes',
    tier: 'catalog',
    mark: 'solidstate',
    domain: 'materials',
    domainLabel: 'Materials',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Maps how lithium ions hop through solid crystals and shifts trust toward physics on unseen crystal families.',
    focusLabel: 'Ion-hopping physics & uncertainty fusion',
    video: {
      slug: 'solid_electrolytes',
      title: 'How Lithium Ions Hop Through Solid Battery Crystals',
      duration: '2:58',
      posterSrc: '/videos/solid_electrolytes.jpg',
      videoUrl: '/videos/solid_electrolytes.mp4?v=9e484a57',
      captionsSrc: '/videos/solid_electrolytes.vtt',
      posterAlt: 'Glowing lithium ion approaching an atomic doorway toward an empty crystal seat',
    },
    popover: {
      header: 'SOLID-STATE BATTERIES · ION FLOW & DOPING',
      body: 'Solid-state batteries replace liquid electrolytes with solid crystals that let lithium ions hop between empty atomic seats. This atlas compares crystal vibrations, doorway spacing, and element substitutions, pairing physical transport priors with uncertainty-weighted blending that automatically falls back to physics on unfamiliar crystal chemistries.',
      metaLabel: 'Paper · PyPI',
      metaValue: 'DOI 10.5281/zenodo.24733471 · solid-electrolytes',
    },
    links: [
      { label: 'Atlas ↗', href: 'https://solid-electrolytes.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24733471', kind: 'paper' },
      { label: 'PyPI', href: 'https://pypi.org/project/solid-electrolytes/', kind: 'pypi' },
      { label: 'GitHub', href: 'https://github.com/ChimdinduDenalexOrakwue/solid-electrolytes', kind: 'github' },
    ],
  },
  {
    id: 'openadmet',
    title: 'OpenADMET',
    tier: 'catalog',
    domain: 'biology',
    domainLabel: 'Biology',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary: 'Explores how small chemical edits change drug safety and liver breakdown.',
    focusLabel: 'Drug safety & one-atom cliffs',
    video: {
      slug: 'openadmet_drug_safety',
      title: 'Why Changing One Atom Can Flip a Safe Drug Into a Toxin',
      duration: '2:51',
      posterSrc: '/videos/openadmet_drug_safety.jpg',
      videoUrl: '/videos/openadmet_drug_safety.mp4?v=1e992ec9',
      captionsSrc: '/videos/openadmet_drug_safety.vtt',
      posterAlt: 'Drug molecule docked beside the active iron center inside a liver enzyme pocket',
    },
    popover: {
      header: 'OPENADMET · DRUG SAFETY & ONE-ATOM CLIFFS',
      body: 'Changing a single atom or flipping a molecule into its mirror image can abruptly change how the body absorbs, clears, or reacts to a medicine. OpenADMET pairs physical 3D shape, mirror-image handedness scores, and deduplicated splits to map chemical safety cliffs while showing honestly where liver-clearance modeling still faces limits.',
      metaLabel: 'Paper · PyPI',
      metaValue: 'DOI 10.5281/zenodo.24733473 · openadmet-physics',
    },
    links: [
      { label: 'Explorer ↗', href: 'https://openadmet-physics.pages.dev', kind: 'live' },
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
    id: 'bbb-kpuu',
    title: 'Blood-Brain Barrier Entry',
    tier: 'catalog',
    domain: 'biology',
    domainLabel: 'Biology',
    licenseLabel: 'MIT',
    statusBadge: 'Partial',
    summary:
      'Models how brain vessel walls and pumps filter medicines, shifting trust toward physics on unfamiliar drugs.',
    focusLabel: 'Membrane physics & uncertainty fusion',
    video: {
      slug: 'bbb_brain_entry',
      title: "How Medicines Cross the Brain's Gatekeepers",
      duration: '3:05',
      posterSrc: '/videos/bbb_brain_entry.jpg',
      videoUrl: '/videos/bbb_brain_entry.mp4?v=ba1d205b',
      captionsSrc: '/videos/bbb_brain_entry.vtt',
      posterAlt: 'Blood-brain barrier fatty membrane separating water-loving heads and an oily core',
    },
    popover: {
      header: 'BLOOD-BRAIN BARRIER · FREE DRUG ENTRY',
      body: 'Many brain medicines fail because tightly packed vessel walls and active efflux pumps push drugs right back into the bloodstream. This interactive model separates passive membrane crossing from active pump removal and uses uncertainty-weighted physics blending to stay reliable on unfamiliar polar molecules while the full write-up is in progress.',
      metaLabel: 'Status · License',
      metaValue: 'In progress · MIT',
    },
    links: [
      { label: 'Explorer ↗', href: 'https://bbb-kpuu.pages.dev', kind: 'live' },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/bbb_kpuu_v2',
        kind: 'github',
      },
    ],
  },
  {
    id: 'huntington-kinetics',
    title: "Huntington's DNA Kinetics",
    tier: 'catalog',
    domain: 'biology',
    domainLabel: 'Biology',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary: 'Formalizes what a single tissue DNA snapshot can and cannot prove about repeat growth.',
    focusLabel: 'Formal kinetics & identifiability',
    video: {
      slug: 'huntington_kinetics',
      title: 'What a Single DNA Snapshot Can—and Cannot—Prove',
      duration: '2:38',
      posterSrc: '/videos/huntington_kinetics.jpg',
      videoUrl: '/videos/huntington_kinetics.mp4?v=a7e5d804',
      captionsSrc: '/videos/huntington_kinetics.vtt',
      posterAlt: 'Three-dimensional DNA double helix highlighting repeating C-A-G segments',
    },
    popover: {
      header: "HUNTINGTON'S DNA KINETICS · CHECKED PROOFS",
      body: "In Huntington's disease, a short DNA repeat lengthens over time inside brain cells while affected cells slowly die. Because a single snapshot mixes repeat expansion and cell loss together, distinct timelines can produce the exact same distribution. Machine-checked Lean 4 theorems map what snapshot data can and cannot separate.",
      metaLabel: 'Paper · License',
      metaValue: 'DOI 10.5281/zenodo.24708715 · MIT',
    },
    links: [
      { label: 'Simulator ↗', href: 'https://huntington-kinetics.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24708715', kind: 'paper' },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/huntington-somatic-cag-kinetics',
        kind: 'github',
      },
    ],
  },
  {
    id: 'exact-decode-kernels',
    title: 'GPU AI Serving Kernels',
    tier: 'catalog',
    domain: 'materials',
    domainLabel: 'Materials',
    licenseLabel: 'MIT',
    summary: 'Explores memory-bound GPU arithmetic and exact parallel text tokenization.',
    focusLabel: 'Memory-bandwidth GPU kernels',
    video: {
      slug: 'gpu_serving_kernels',
      title: 'Why Modern GPUs Spend Most of Their Time Waiting for Memory',
      duration: '2:42',
      posterSrc: '/videos/gpu_serving_kernels.jpg',
      videoUrl: '/videos/gpu_serving_kernels.mp4?v=9d82aa55',
      captionsSrc: '/videos/gpu_serving_kernels.vtt',
      posterAlt: 'Parallel GPU token merge peaks glowing above letter tiles and compute cores',
    },
    popover: {
      header: 'GPU SERVING KERNELS · MEMORY-SPEED MATH',
      body: 'During single-stream text generation, modern GPUs spend far more time moving weights and attention history from memory than doing arithmetic. This explorer illustrates roofline bandwidth limits, fused decoding kernels, and exact parallel text splitting on NVIDIA and Apple GPUs.',
      metaLabel: 'Code · License',
      metaValue: 'exact-decode-kernels · MIT',
    },
    links: [
      { label: 'Explorer ↗', href: 'https://exact-decode-kernels.pages.dev', kind: 'live' },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/exact-decode-kernels',
        kind: 'github',
      },
    ],
  },
  {
    id: 'dna-storage',
    title: 'DNA Storage Bounds',
    tier: 'catalog',
    domain: 'quantum',
    domainLabel: 'Quantum & Math',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary: 'Proves mathematical packing limits for DNA strands that survive deletion typos.',
    focusLabel: 'Combinatorial packing bounds',
    video: {
      slug: 'dna_storage_bounds',
      title: 'How Much Data Can You Pack Into DNA Without Typos?',
      duration: '2:45',
      posterSrc: '/videos/dna_storage_bounds.jpg',
      videoUrl: '/videos/dna_storage_bounds.mp4?v=d1dcfda6',
      captionsSrc: '/videos/dna_storage_bounds.vtt',
      posterAlt: 'Non-overlapping DNA deletion-error safety bubbles of varying sizes',
    },
    popover: {
      header: 'DNA DATA STORAGE · PROVED PACKING LIMITS',
      body: 'DNA can store dense digital archives, but missing-letter deletion errors blur messages unless codewords keep safety buffers apart. This project computes replayable mathematical upper bounds on how many deletion-safe strands fit into a given alphabet and strand length.',
      metaLabel: 'Paper · License',
      metaValue: 'DOI 10.5281/zenodo.24711884 · MIT',
    },
    links: [
      { label: 'Explorer ↗', href: 'https://combinatorial-certificates.pages.dev', kind: 'live' },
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
    id: 'lefttosolve',
    title: 'LeftToSolve Math Proofs',
    tier: 'catalog',
    domain: 'quantum',
    domainLabel: 'Quantum & Math',
    licenseLabel: 'Apache-2.0',
    summary:
      'Complete formal proofs checked line by line in Lean 4, paired with one-step hindsight proof-step guidance.',
    focusLabel: 'Lean 4 proofs & hindsight search',
    video: {
      slug: 'erdos_and_lean_proofs',
      title: 'An Ancient Fraction Puzzle and How Computers Check Proofs',
      duration: '3:25',
      posterSrc: '/videos/erdos_and_lean_proofs.jpg',
      videoUrl: '/videos/erdos_and_lean_proofs.mp4?v=b02a00c8',
      captionsSrc: '/videos/erdos_and_lean_proofs.vtt',
      posterAlt: 'Glowing unit fraction bars showing 1/11 plus 1/12 overflowing 1/7 beneath numbered circles',
    },
    popover: {
      header: 'LEFTTOSOLVE · MACHINE-CHECKED PROOFS',
      body: 'Formal proofs and counterexamples in number theory, combinatorics, and geometry from open math problem lists. Every logical step is checked automatically by the Lean 4 proof assistant under standard axioms, alongside a one-step hindsight critic that ranks next proof moves more reliably than multi-step guesswork on deeper theorems.',
      metaLabel: 'Code · License',
      metaValue: 'open-math-agents · Apache-2.0',
    },
    links: [
      { label: 'Explorer ↗', href: 'https://open-math-agents.pages.dev', kind: 'live' },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/open-math-agents',
        kind: 'github',
      },
    ],
  },
  {
    id: 'dualfast',
    title: 'Efficient Learning',
    shortLabel: 'AI Explorer',
    tier: 'catalog',
    mark: 'dualfast',
    domain: 'materials',
    domainLabel: 'AI & Systems',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Interactive browser lab for 2-bit lattice AI, interference-free memory, linear backbones, raw bytes, and exact parallel decoding.',
    focusLabel: 'Compact & continual AI',
    popover: {
      header: 'EFFICIENT LEARNING · INTERACTIVE AI LAB',
      body: 'A unified browser workspace covering 2-bit lattice weights and 3D hardware blueprints (Tessera), gated interference-free memory (Living Memory), pure linear-time backbones with fused depth recurrence (DualFast), adaptive byte pacing with lattice pattern lookup (IsoBit), and exact parallel decoding with basin-safe training (Equinox).',
      metaLabel: 'Explorer · License',
      metaValue: 'denalex-efficient-learning.pages.dev · MIT',
    },
    links: [
      { label: 'Explorer ↗', href: AI_EXPLORER_URL, kind: 'live' },
      { label: '5 PDFs ↑', href: '#efficient-ai', kind: 'paper' },
      {
        label: 'Zenodo',
        href: 'https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A0009-0003-9851-042X',
        kind: 'release',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/efficient-learning-lab',
        kind: 'github',
      },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.tier === 'featured');

export const DOMAIN_TABS: readonly DomainTabSpec[] = [
  { id: 'all', label: 'All' },
  { id: 'biology', label: 'Biology' },
  { id: 'quantum', label: 'Quantum & Math' },
  { id: 'materials', label: 'Materials & AI' },
];

export function filterCatalogProjects(domain: DomainId): readonly ProjectItem[] {
  if (domain === 'all') {
    return PROJECTS;
  }
  return PROJECTS.filter((p) => p.domain === domain);
}

export function projectToLightboxVideo(project: ProjectItem): LightboxVideo | null {
  if (!project.video) {
    return null;
  }
  const liveLink = project.links.find((l) => l.kind === 'live');
  return {
    id: project.id,
    badgeLabel: project.title,
    title: project.video.title,
    duration: project.video.duration,
    slug: project.video.slug,
    posterSrc: project.video.posterSrc,
    videoUrl: project.video.videoUrl,
    captionsSrc: project.video.captionsSrc,
    primaryLink: liveLink
      ? {
          label: liveLink.label === 'Open ↗' ? `Open ${project.title} ↗` : liveLink.label,
          href: liveLink.href,
        }
      : undefined,
  };
}
