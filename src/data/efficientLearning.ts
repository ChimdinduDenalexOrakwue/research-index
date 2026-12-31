import {
  AI_EXPLORER_GITHUB_URL,
  AI_EXPLORER_URL,
  AI_PROGRAM_OVERVIEW_DOI_URL,
  type PopoverSpec,
} from './projects.ts';

export { AI_EXPLORER_GITHUB_URL, AI_PROGRAM_OVERVIEW_DOI_URL };

export interface AiPaperVideo {
  slug: string;
  title: string;
  duration: string;
  posterSrc: string;
  captionSrc: string;
  videoUrl: string;
  posterAlt: string;
}

export interface AiPaperModule {
  id: string;
  name: string;
  summary: string;
  sandboxUrl: string;
  pdfUrl: string;
  doiUrl: string;
  video: AiPaperVideo;
  popover: PopoverSpec;
}

export const AI_EXPLORER_SCOPE_POPOVER: PopoverSpec = {
  header: 'EFFICIENT LEARNING · INTERACTIVE LAB',
  body: 'An interactive browser workspace covering five machine-learning architectures: Tessera, Living Memory, DualFast, IsoBit, and Equinox. Each card plays a short conceptual explainer video and links directly to its interactive sandbox.',
  metaLabel: 'Overview · License',
  metaValue: 'DOI 10.5281/zenodo.25373798 · MIT',
};

export const AI_PAPER_MODULES: readonly AiPaperModule[] = [
  {
    id: 'tessera',
    name: 'Tessera',
    summary:
      'Packs eight weights onto a 2-bit lattice with exact Hadamard smoothing and fixed-point training.',
    sandboxUrl: `${AI_EXPLORER_URL}/#tessera`,
    pdfUrl: '/papers/Tessera_2Bit_Lattices_v1.pdf',
    doiUrl: 'https://doi.org/10.5281/zenodo.25614221',
    video: {
      slug: 'tessera_2bit_lattices',
      title: 'How Sphere Packing Shrinks an AI to 2 Bits',
      duration: '3:20',
      posterSrc: '/videos/tessera_2bit_lattices.jpg',
      captionSrc: '/videos/tessera_2bit_lattices.vtt',
      videoUrl: '/videos/tessera_2bit_lattices.mp4?v=435c3a5f',
      posterAlt: 'E8 lattice sphere-packing geometry diagram for Tessera',
    },
    popover: {
      header: 'TESSERA · 2-BIT LATTICE WEIGHTS',
      body: 'Instead of rounding each weight alone, Tessera packs blocks of eight onto an eight-dimensional lattice with double-Hadamard smoothing. Exact trunk rounding avoids quality loss and removes floating-point master weights, though training still stores an integer phase state. Analytical bounds compare matched HBM4 memory limits without assuming custom chip RTL or cryo cooling.',
      metaLabel: 'Focus',
      metaValue: 'E8 lattice weights · Fixed-point training',
    },
  },
  {
    id: 'living-memory',
    name: 'Living Memory',
    summary:
      'Tests protected weight updates and compact algebraic storage for adding new facts, with honest open-domain limits.',
    sandboxUrl: `${AI_EXPLORER_URL}/#living-memory`,
    pdfUrl: '/papers/LivingMemory_WakeSleep_v1.pdf',
    doiUrl: 'https://doi.org/10.5281/zenodo.25614223',
    video: {
      slug: 'living_memory',
      title: 'How an AI Learns New Facts Without Forgetting',
      duration: '3:12',
      posterSrc: '/videos/living_memory.jpg',
      captionSrc: '/videos/living_memory.vtt',
      videoUrl: '/videos/living_memory.mp4?v=0f17295a',
      posterAlt: 'Perpendicular subspace update vectors rising above the knowledge plane for Living Memory',
    },
    popover: {
      header: 'LIVING MEMORY · SUBSPACE WEIGHT UPDATES',
      body: 'Standard weight updates overwrite older skills when learning new facts. Living Memory tests compact algebraic addressing and two-sided curvature updates that lift controlled clinical recall on 1.5B models. At 3B open-domain scale, out-of-domain false triggers reach 36.5% to 39.1% and general knowledge drops, marking clear unsolved limits.',
      metaLabel: 'Focus',
      metaValue: 'Subspace updates · Open-domain limits',
    },
  },
  {
    id: 'dualfast',
    name: 'DualFast',
    summary:
      'Combines linear recurrence with sparse attention layers and key centering to cut long-context memory.',
    sandboxUrl: `${AI_EXPLORER_URL}/#dualfast`,
    pdfUrl: '/papers/DualFast_HybridBackbone_v1.pdf',
    doiUrl: 'https://doi.org/10.5281/zenodo.25614225',
    video: {
      slug: 'dualfast_attention',
      title: 'Breaking the Attention Bottleneck With a 7-to-1 Highway',
      duration: '3:07',
      posterSrc: '/videos/dualfast_attention.jpg',
      captionSrc: '/videos/dualfast_attention.vtt',
      videoUrl: '/videos/dualfast_attention.mp4?v=f489711c',
      posterAlt: 'Seven linear conveyor layers and one sharp spotlight diagram for DualFast',
    },
    popover: {
      header: 'DUALFAST · HYBRID LINEAR-ATTENTION BACKBONE',
      body: 'Full attention compares every token with every earlier token, making long contexts expensive. DualFast mixes linear recurrent layers with sparse global attention and zero-mean key centering to compress total recurrent and attention cache state. Benchmarks also document where pure linear layers regress and why position-free attention did not beat rotary key stability.',
      metaLabel: 'Focus',
      metaValue: 'Hybrid attention · State compression',
    },
  },
  {
    id: 'isobit',
    name: 'IsoBit',
    summary:
      'Reads raw bytes on an adaptive surprise clock with lattice pattern lookups and explicit wall-clock trade-offs.',
    sandboxUrl: `${AI_EXPLORER_URL}/#isobit`,
    pdfUrl: '/papers/IsoBit_ProperInformationTime_v1.pdf',
    doiUrl: 'https://doi.org/10.5281/zenodo.25614227',
    video: {
      slug: 'isobit_proper_time',
      title: 'Why AI Should Measure Time in Surprise, Not Words',
      duration: '2:59',
      posterSrc: '/videos/isobit_proper_time.jpg',
      captionSrc: '/videos/isobit_proper_time.vtt',
      videoUrl: '/videos/isobit_proper_time.mp4?v=5a46099d',
      posterAlt: 'Raw bytes mapped onto constant-surprise proper information time for IsoBit',
    },
    popover: {
      header: 'ISOBIT · ADAPTIVE BYTE PACING & LOOKUPS',
      body: 'Fixed word dictionaries split rare spellings and arithmetic digits awkwardly. IsoBit reads raw bytes directly using a causal prefix-sum clock paired with fast lattice table lookups, improving carry arithmetic and character-level tasks. Benchmarks also report the real trade-offs: longer wall-clock training times and slower English prose decoding than standard word-table baselines.',
      metaLabel: 'Focus',
      metaValue: 'Adaptive byte clock · Lattice lookups',
    },
  },
  {
    id: 'equinox',
    name: 'Equinox',
    summary:
      'Verifies drafted token blocks in parallel using coupled sampling and fixed addition order so answers stay exact.',
    sandboxUrl: `${AI_EXPLORER_URL}/#equinox`,
    pdfUrl: '/papers/Equinox_ExactDecode_v1.pdf',
    doiUrl: 'https://doi.org/10.5281/zenodo.25819791',
    video: {
      slug: 'equinox_parallel_decoding',
      title: 'How an AI Writes Many Words at Once Without Changing a Single Answer',
      duration: '3:05',
      posterSrc: '/videos/equinox_parallel_decoding.jpg',
      captionSrc: '/videos/equinox_parallel_decoding.vtt',
      videoUrl: '/videos/equinox_parallel_decoding.mp4?v=520674c1',
      posterAlt: 'Parallel horizontal token lanes locking in together for Equinox',
    },
    popover: {
      header: 'EQUINOX · EXACT PARALLEL DECODING',
      body: 'Standard language models decode one token at a time while GPU compute waits on memory. Equinox proves causal coupled Gumbel-Max sampling exactness and pairs it with row-independent Metal and CUDA kernels so parallel checks match sequential outputs. The paper also reports measured limits on trained long-context retrieval and cone collapse.',
      metaLabel: 'Focus',
      metaValue: 'Coupled sampling · Exact parallel decode',
    },
  },
];
