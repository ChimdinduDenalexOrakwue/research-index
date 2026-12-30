export type ProjectSiteId =
  | 'hub'
  | 'efficient-learning'
  | 'thermoab'
  | 'thermorna'
  | 'thermoidp'
  | 'openadmet'
  | 'bbb'
  | 'huntington'
  | 'qldpc'
  | 'electrolytes'
  | 'kernels'
  | 'combinatorics'
  | 'lefttosolve'
  | 'history-scripts';

export interface ProjectSiteItem {
  id: ProjectSiteId;
  title: string;
  href: string;
  hubHref?: string;
  subtitle: string;
}

export interface ProjectSiteGroup {
  label: string;
  items: readonly ProjectSiteItem[];
}

export const HUB_URL = 'https://denalex-computational-science.pages.dev/';

export const PROJECT_SUITE_GROUPS: readonly ProjectSiteGroup[] = [
  {
    label: 'Overall Hub',
    items: [
      {
        id: 'hub',
        title: 'All Research Hub',
        href: HUB_URL,
        subtitle: 'Interactive tools, papers & videos',
      },
    ],
  },
  {
    label: 'Efficient AI',
    items: [
      {
        id: 'efficient-learning',
        title: 'Efficient Learning Lab',
        href: 'https://denalex-efficient-learning.pages.dev',
        subtitle: 'Compact, continual & parallel AI models',
      },
    ],
  },
  {
    label: 'Proteins & RNA',
    items: [
      {
        id: 'thermoab',
        title: 'ThermoAb',
        href: 'https://thermoab.dev',
        subtitle: 'Antibody stability and clumping physics',
      },
      {
        id: 'thermorna',
        title: 'ThermoRNA',
        href: 'https://thermorna.com',
        subtitle: 'RNA folding and loop protection',
      },
      {
        id: 'thermoidp',
        title: 'ThermoIDP',
        href: 'https://thermoidp.com',
        subtitle: 'Flexible proteins, droplets & tangles',
      },
    ],
  },
  {
    label: 'Drug Safety & Brain',
    items: [
      {
        id: 'openadmet',
        title: 'OpenADMET',
        href: 'https://openadmet-physics.pages.dev',
        subtitle: 'Drug safety and liver tests',
      },
      {
        id: 'bbb',
        title: 'Blood-Brain Barrier',
        href: 'https://bbb-kpuu.pages.dev',
        subtitle: 'How medicines enter brain tissue',
      },
      {
        id: 'huntington',
        title: "Huntington's DNA Kinetics",
        href: 'https://huntington-kinetics.pages.dev',
        subtitle: 'DNA repeat growth & proofs',
      },
    ],
  },
  {
    label: 'Quantum, Materials & Hardware',
    items: [
      {
        id: 'qldpc',
        title: 'Quantum Error Codes',
        href: 'https://qldpc-codes.pages.dev',
        subtitle: 'Two-layer quantum bit protection',
      },
      {
        id: 'electrolytes',
        title: 'Solid Battery Crystals',
        href: 'https://solid-electrolytes.pages.dev',
        subtitle: 'Solid-state lithium crystal pathways',
      },
      {
        id: 'kernels',
        title: 'GPU Serving Kernels',
        href: 'https://exact-decode-kernels.pages.dev',
        subtitle: 'Memory-speed AI chip kernels',
      },
    ],
  },
  {
    label: 'Math & History',
    items: [
      {
        id: 'combinatorics',
        title: 'DNA Storage Bounds',
        href: 'https://combinatorial-certificates.pages.dev',
        subtitle: 'Proved limits for DNA storage',
      },
      {
        id: 'lefttosolve',
        title: 'LeftToSolve Math Proofs',
        href: 'https://open-math-agents.pages.dev',
        subtitle: 'Machine-checked math proofs in Lean 4',
      },
      {
        id: 'history-scripts',
        title: 'History & Ancient Scripts',
        href: 'https://denalex-computational-science.pages.dev/#history-scripts',
        hubHref: '#history-scripts',
        subtitle: 'Renaissance cipher, Inca khipus & Linear A',
      },
    ],
  },
] as const;
