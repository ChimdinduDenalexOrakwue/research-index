import type { LightboxVideo } from '../components/VideoLightbox.tsx';

export type DomainId = 'all' | 'biology' | 'quantum' | 'ai' | 'materials' | 'gpu-kernels';

export type ProjectDomain = Exclude<DomainId, 'all'>;

export type MarkId = 'thermoab' | 'qldpc' | 'thermorna' | 'thermoidp' | 'solidstate' | 'dualfast';

export type LinkKind = 'live' | 'paper' | 'pypi' | 'github' | 'release' | 'archive';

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
  tier: 'featured' | 'catalog';
  mark?: MarkId;
  domain: ProjectDomain;
  domainLabel: string;
  licenseLabel: string;
  statusBadge?: 'Partial';
  summary: string;
  cardSummary?: string;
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
export const AI_PROGRAM_OVERVIEW_DOI_URL = 'https://doi.org/10.5281/zenodo.25373798';

export const EXTERNAL_PROFILES = {
  aiExplorer: AI_EXPLORER_URL,
  orcid: 'https://orcid.org/0009-0003-9851-042X',
  github: 'https://github.com/ChimdinduDenalexOrakwue',
  pypi: 'https://pypi.org/user/DenalexOrakwue/',
  zenodo:
    'https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A0009-0003-9851-042X',
  x: 'https://x.com/denalexorakwue',
} as const;

export const METAL_KERNEL_SCOPE_POPOVER: PopoverSpec = {
  header: 'APPLE SILICON GPU KERNELS · OPEN PACKAGES',
  body: 'Three standalone open-source Metal GPU packages for Apple Silicon Macs covering protein and RNA physics, hybrid long-context AI memory, and exact parallel text tokenization. Each card plays a short visual explainer and links to its source code and tagged release.',
  metaLabel: 'Platform · License',
  metaValue: 'Apple Silicon · MIT',
};

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'thermoab',
    title: 'ThermoAb',
    tier: 'featured',
    mark: 'thermoab',
    domain: 'biology',
    domainLabel: 'Biology',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Models why antibody medicines stay dissolved or clump using 3D surface charge and water physics.',
    focusLabel: '3D water & charge physics',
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
      body: 'Antibody medicines fail when molecules stick together or unfold in storage. ThermoAb scores three-dimensional surface charge, axial dipoles, and water-repelling patches across clinical antibody datasets. You can test how sequence edits shift stability and self-association risk.',
      metaLabel: 'Paper · PyPI · License',
      metaValue: 'DOI 10.5281/zenodo.24727880 · thermoab · MIT',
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
      body: 'Quantum bits lose data fast, so error codes spread states across many physical qubits using parity checks. This tool explores compact codes on two flat crossing-free layers, four-tile hardware routing, and cyclic measurement loops. On optical links, link-aware decoding cuts X-type errors 2.10× on average (up to 4.41× across 20,000 shots).',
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
      metaLabel: 'Paper · PyPI · License',
      metaValue: 'DOI 10.5281/zenodo.24733469 · thermorna · MIT',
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
      metaLabel: 'Paper · PyPI · License',
      metaValue: 'DOI 10.5281/zenodo.24708774 · thermoidp · MIT',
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
      'Maps how lithium ions hop through solid battery crystals using periodic 3D percolation physics.',
    focusLabel: '3D ion-hopping & percolation physics',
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
      body: 'Solid-state batteries replace flammable liquids with solid crystals that let lithium ions hop between empty sites. This atlas computes exact three-dimensional periodic percolation paths, doorway spacing, and phase stability. Static rankings act as an initial filter before costly dynamic simulations.',
      metaLabel: 'Paper · PyPI',
      metaValue: 'DOI 10.5281/zenodo.24733471 · solid-electrolytes',
    },
    links: [
      { label: 'Open ↗', href: 'https://solid-electrolytes.pages.dev', kind: 'live' },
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
      body: 'Changing a single atom can abruptly alter how the body absorbs, clears, or reacts to a medicine. OpenADMET pairs 3D physical descriptors, enzyme calibration, and deduplicated splits across 29 drug-safety tasks. It also maps where liver-clearance models still hit noise floors.',
      metaLabel: 'Paper · PyPI',
      metaValue: 'DOI 10.5281/zenodo.24733473 · openadmet-physics',
    },
    links: [
      { label: 'Open ↗', href: 'https://openadmet-physics.pages.dev', kind: 'live' },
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
    licenseLabel: 'MIT · CC-BY 4.0',
    statusBadge: 'Partial',
    summary:
      'Models how brain vessel walls and efflux pumps control which medicines reach brain tissue.',
    focusLabel: 'Membrane crossing & efflux pumps',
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
      body: 'Many brain medicines fail because tight vessel walls and active pumps push drugs back into the blood. This interactive model separates passive membrane crossing from active pump removal on a deduplicated rat dataset. Direct human translation remains limited.',
      metaLabel: 'Paper · License',
      metaValue: 'DOI 10.5281/zenodo.25245313 · MIT',
    },
    links: [
      { label: 'Open ↗', href: 'https://bbb-kpuu.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.25245313', kind: 'paper' },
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
      { label: 'Open ↗', href: 'https://huntington-kinetics.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.24708715', kind: 'paper' },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/huntington-somatic-cag-kinetics',
        kind: 'github',
      },
    ],
  },
  {
    id: 'metalbio',
    title: 'MetalBio',
    tier: 'catalog',
    domain: 'gpu-kernels',
    domainLabel: 'GPU Kernels',
    licenseLabel: 'MIT',
    summary:
      'Runs flexible protein motion and exact RNA folding straight on Apple Silicon graphics cores.',
    cardSummary:
      "Runs flexible protein motion and exact RNA folding straight on a Mac's graphics chip without waiting on main memory.",
    focusLabel: 'Apple Silicon protein & RNA physics',
    video: {
      slug: 'metalbio_kernels',
      title: 'How Tiny On-Chip Memory Speeds Up Protein and RNA Physics',
      duration: '2:59',
      posterSrc: '/videos/metalbio_kernels.jpg',
      videoUrl: '/videos/metalbio_kernels.mp4?v=c9cb7992',
      captionsSrc: '/videos/metalbio_kernels.vtt',
      posterAlt:
        'Parallel diagonal wavefront mapping RNA folding cells directly onto Apple Silicon GPU cores',
    },
    popover: {
      header: 'METALBIO · PROTEIN & RNA GPU PHYSICS',
      body: 'Flexible proteins wiggle like loose chains in water, and RNA strands fold differently as temperatures change. MetalBio runs both physics engines straight on Apple Silicon graphics cores using fast on-chip memory, matching reference CPU math closely. Small protein boxes and very short RNA strands still run faster on a regular CPU.',
      metaLabel: 'DOI · Platform · License',
      metaValue: '10.5281/zenodo.25890387 · Apple Silicon · MIT',
    },
    links: [
      {
        label: 'Download metalbio-v0.1.0.tar.gz',
        href: 'https://zenodo.org/records/25890388/files/metalbio-v0.1.0.tar.gz?download=1',
        kind: 'archive',
      },
      {
        label: 'Zenodo',
        href: 'https://doi.org/10.5281/zenodo.25890387',
        kind: 'paper',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/metalbio',
        kind: 'github',
      },
      {
        label: 'Release',
        href: 'https://github.com/ChimdinduDenalexOrakwue/metalbio/releases/tag/v0.1.0',
        kind: 'release',
      },
    ],
  },
  {
    id: 'metalgraph-hybrid',
    title: 'MetalGraph Hybrid',
    tier: 'catalog',
    domain: 'gpu-kernels',
    domainLabel: 'GPU Kernels',
    licenseLabel: 'MIT',
    summary:
      'Combines compact memory updates and compressed attention in one laptop GPU pass for long-text AI.',
    cardSummary:
      'Combines compact memory updates and compressed attention in one laptop GPU pass to speed up long-text AI.',
    focusLabel: 'Hybrid long-context laptop GPU kernels',
    video: {
      slug: 'metalgraph_hybrid_kernels',
      title: 'Breaking the AI Memory Wall Inside One Laptop Chip',
      duration: '2:39',
      posterSrc: '/videos/metalgraph_hybrid_kernels.jpg',
      videoUrl: '/videos/metalgraph_hybrid_kernels.mp4?v=a104231c',
      captionsSrc: '/videos/metalgraph_hybrid_kernels.vtt',
      posterAlt:
        'Hybrid AI memory highway linking unified memory to private GPU memory in-place updates and math engines',
    },
    popover: {
      header: 'METALGRAPH HYBRID · LONG-CONTEXT AI MEMORY',
      body: 'Hybrid AI models pair a compact running sketchpad with a compressed archive of past text so long prompts fit inside one laptop chip. MetalGraph Hybrid fuses both steps into one Apple Silicon GPU pass with zero copies back to the CPU. On large batches, standard built-in matrix engines still win on raw throughput.',
      metaLabel: 'DOI · Platform · License',
      metaValue: '10.5281/zenodo.25890389 · Apple Silicon · MIT',
    },
    links: [
      {
        label: 'Download metalgraph-hybrid-v0.1.0.tar.gz',
        href: 'https://zenodo.org/records/25890390/files/metalgraph-hybrid-v0.1.0.tar.gz?download=1',
        kind: 'archive',
      },
      {
        label: 'Zenodo',
        href: 'https://doi.org/10.5281/zenodo.25890389',
        kind: 'paper',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/metalgraph-hybrid',
        kind: 'github',
      },
      {
        label: 'Release',
        href: 'https://github.com/ChimdinduDenalexOrakwue/metalgraph-hybrid/releases/tag/v0.1.0',
        kind: 'release',
      },
    ],
  },
  {
    id: 'sievetok-metal',
    title: 'SieveTok-Metal',
    tier: 'catalog',
    domain: 'gpu-kernels',
    domainLabel: 'GPU Kernels',
    licenseLabel: 'MIT',
    summary:
      'Splits long text into exact AI word pieces in parallel on Apple Silicon unified memory.',
    cardSummary:
      'Splits long text into exact AI word pieces in parallel on a Mac GPU using a fast lookup table and shared memory.',
    focusLabel: 'Exact parallel GPU text tokenization',
    video: {
      slug: 'sievetok_metal_kernels',
      title: 'How a GPU Cuts Text Into Word Pieces All at Once',
      duration: '2:56',
      posterSrc: '/videos/sievetok_metal_kernels.jpg',
      videoUrl: '/videos/sievetok_metal_kernels.mp4?v=65bedb14',
      captionsSrc: '/videos/sievetok_metal_kernels.vtt',
      posterAlt:
        'Static vocabulary hash sieve matching common word pieces in parallel with exact fallback on rare misses',
    },
    popover: {
      header: 'SIEVETOK-METAL · PARALLEL GPU TOKENIZATION',
      body: 'Before an AI reads text, a tokenizer cuts it into numbered word pieces. Building on SieveTok (Zhang & Cao, 2026), SieveTok-Metal matches common pieces in parallel through a fast lookup table and falls back to exact splitting only on rare leftovers using shared Mac memory. Unbroken Chinese, Japanese, or Korean (CJK) text or long non-spaced digit runs slow down the sieve and still favor a CPU.',
      metaLabel: 'DOI · Platform · License',
      metaValue: '10.5281/zenodo.25890391 · Apple Silicon · MIT',
    },
    links: [
      {
        label: 'Download sievetok-metal-v0.1.0.tar.gz',
        href: 'https://zenodo.org/records/25890392/files/sievetok-metal-v0.1.0.tar.gz?download=1',
        kind: 'archive',
      },
      {
        label: 'Zenodo',
        href: 'https://doi.org/10.5281/zenodo.25890391',
        kind: 'paper',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/sievetok-metal',
        kind: 'github',
      },
      {
        label: 'Release',
        href: 'https://github.com/ChimdinduDenalexOrakwue/sievetok-metal/releases/tag/v0.1.0',
        kind: 'release',
      },
    ],
  },
  {
    id: 'exact-decode-kernels',
    title: 'GPU AI Serving Kernels',
    tier: 'catalog',
    domain: 'gpu-kernels',
    domainLabel: 'GPU Kernels',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Explores memory-bound GPU arithmetic and exact parallel text tokenization interactively in the browser.',
    focusLabel: 'Memory-bandwidth GPU kernels',
    video: {
      slug: 'gpu_serving_kernels',
      title: 'Why Modern GPUs Spend Most of Their Time Waiting for Memory',
      duration: '2:46',
      posterSrc: '/videos/gpu_serving_kernels.jpg',
      videoUrl: '/videos/gpu_serving_kernels.mp4?v=198f7881',
      captionsSrc: '/videos/gpu_serving_kernels.vtt',
      posterAlt: 'Parallel GPU token merge peaks glowing above letter tiles and compute cores',
    },
    popover: {
      header: 'GPU SERVING KERNELS · MEMORY-SPEED MATH',
      body: 'During single-stream text generation, modern GPUs spend far more time moving weights and attention history from memory than doing arithmetic. This explorer illustrates roofline bandwidth limits, fused decoding kernels, and exact parallel text splitting on NVIDIA and Apple GPUs.',
      metaLabel: 'Paper · License',
      metaValue: 'DOI 10.5281/zenodo.25245315 · MIT',
    },
    links: [
      { label: 'Open ↗', href: 'https://exact-decode-kernels.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.25245315', kind: 'paper' },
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
      { label: 'Open ↗', href: 'https://combinatorial-certificates.pages.dev', kind: 'live' },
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
    licenseLabel: 'Apache-2.0 · CC-BY 4.0',
    summary:
      'Complete formal proofs checked line by line in Lean 4 and re-verified with an independent Rust checker.',
    focusLabel: 'Lean 4 & independent Rust checking',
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
      body: 'Formal proofs and counterexamples in number theory, combinatorics, and geometry compiled from community math problem lists. Every proof is checked by Lean 4 under standard axioms and replayed through an independent Rust kernel checker. Most credited proofs formalize already-settled literature rather than open conjectures.',
      metaLabel: 'Paper · License',
      metaValue: 'DOI 10.5281/zenodo.25245317 · Apache-2.0',
    },
    links: [
      { label: 'Open ↗', href: 'https://open-math-agents.pages.dev', kind: 'live' },
      { label: 'Paper', href: 'https://doi.org/10.5281/zenodo.25245317', kind: 'paper' },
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
    domain: 'ai',
    domainLabel: 'AI & Systems',
    licenseLabel: 'MIT · CC-BY 4.0',
    summary:
      'Interactive browser lab for 2-bit lattice weights, subspace memory, hybrid attention, raw bytes, and exact decoding.',
    focusLabel: 'Compact & continual AI',
    popover: {
      header: 'EFFICIENT LEARNING · INTERACTIVE AI LAB',
      body: 'A browser workspace covering five efficient AI architectures and their measured failure walls. Explore 2-bit lattice weights (Tessera), subspace memory (Living Memory), and hybrid linear attention (DualFast). Compare them with adaptive byte pacing (IsoBit) and exact parallel decoding (Equinox).',
      metaLabel: 'Paper · License',
      metaValue: 'DOI 10.5281/zenodo.25373798 · MIT',
    },
    links: [
      { label: 'Open ↗', href: AI_EXPLORER_URL, kind: 'live' },
      { label: 'Paper', href: AI_PROGRAM_OVERVIEW_DOI_URL, kind: 'paper' },
      {
        label: 'GitHub',
        href: 'https://github.com/ChimdinduDenalexOrakwue/efficient-learning-lab',
        kind: 'github',
      },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.tier === 'featured');

export const METAL_KERNEL_PROJECTS = PROJECTS.filter((p) =>
  p.links.some((l) => l.kind === 'archive'),
);

export const DOMAIN_TABS: readonly DomainTabSpec[] = [
  { id: 'all', label: 'All' },
  { id: 'biology', label: 'Biology' },
  { id: 'quantum', label: 'Quantum & Math' },
  { id: 'ai', label: 'AI & Systems' },
  { id: 'materials', label: 'Materials' },
  { id: 'gpu-kernels', label: 'GPU Kernels' },
];

export function filterFeaturedProjects(domain: DomainId): readonly ProjectItem[] {
  if (domain === 'all') {
    return FEATURED_PROJECTS;
  }
  return PROJECTS.filter((p) => p.domain === domain);
}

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
  const archiveLink = project.links.find((l) => l.kind === 'archive');
  const docLink =
    project.links.find((l) => l.kind === 'paper') ??
    project.links.find((l) => l.kind === 'release');
  const githubLink = project.links.find((l) => l.kind === 'github');
  const iconLinks = !liveLink
    ? [
        ...(docLink ? [{ href: docLink.href, label: docLink.label, icon: 'paper' as const }] : []),
        ...(githubLink
          ? [{ href: githubLink.href, label: githubLink.label, icon: 'github' as const }]
          : []),
      ]
    : undefined;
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
    downloadLink:
      !liveLink && archiveLink
        ? {
            label: archiveLink.label,
            href: archiveLink.href,
          }
        : undefined,
    iconLinks: iconLinks && iconLinks.length > 0 ? iconLinks : undefined,
  };
}
