import { AI_EXPLORER_GITHUB_URL, AI_EXPLORER_URL, type PopoverSpec } from './projects.ts';

export { AI_EXPLORER_GITHUB_URL };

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
  video: AiPaperVideo;
  popover: PopoverSpec;
}

export const AI_EXPLORER_SCOPE_POPOVER: PopoverSpec = {
  header: 'EFFICIENT LEARNING · INTERACTIVE LAB',
  body: 'An interactive browser workspace covering five machine-learning architectures: Tessera, Living Memory, DualFast, IsoBit, and Equinox. Each card plays a short conceptual explainer video and links directly to its interactive sandbox.',
  metaLabel: 'Explorer · License',
  metaValue: 'denalex-efficient-learning.pages.dev · MIT',
};

export const AI_PAPER_MODULES: readonly AiPaperModule[] = [
  {
    id: 'tessera',
    name: 'Tessera',
    summary:
      'Packs eight weights onto a 2-bit geometric grid with master-free training and a 3D silicon blueprint.',
    sandboxUrl: `${AI_EXPLORER_URL}/#tessera`,
    pdfUrl: '/papers/Tessera_2Bit_Lattices_v1.pdf',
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
      body: 'Instead of rounding every weight separately, Tessera packs blocks of eight onto an eight-dimensional lattice with double-Hadamard smoothing, compact 6-bit logarithmic scales, and master-free training. Its hardware explorer compares the Landauer limit against room-temperature 3D stacked silicon, cryo-resonant chips, and why analog crossbars struggle on lattice levels.',
      metaLabel: 'Focus',
      metaValue: 'Lattice weights · 3D silicon blueprint',
    },
  },
  {
    id: 'living-memory',
    name: 'Living Memory',
    summary:
      'Folds new facts into protected weight directions using multi-skill filtering and a causal memory gate.',
    sandboxUrl: `${AI_EXPLORER_URL}/#living-memory`,
    pdfUrl: '/papers/LivingMemory_WakeSleep_v1.pdf',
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
      header: 'LIVING MEMORY · LEARN WITHOUT FORGETTING',
      body: 'Standard neural updates overwrite old skills when learning new documents, and calibrating protection on plain prose alone still leaves a math and trivia blind spot. Living Memory pairs balanced two-sided curvature filtering across multiple skills with a causal Atlas gate so new facts stick while unrelated math and knowledge stay undisturbed.',
      metaLabel: 'Focus',
      metaValue: 'Protected updates · Causal memory gate',
    },
  },
  {
    id: 'dualfast',
    name: 'DualFast',
    summary:
      'Replaces quadratic attention with pure linear-time layers, fused depth recurrence, and 8.7× smaller asymmetric memory caching.',
    sandboxUrl: `${AI_EXPLORER_URL}/#dualfast`,
    pdfUrl: '/papers/DualFast_HybridBackbone_v1.pdf',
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
      header: 'DUALFAST · LINEAR BACKBONE & COMPACT CACHE',
      body: 'Full attention compares every word with every earlier word, making long text costly. DualFast scales to pure linear-time layers with fused copy-paste recall and fused two-dimensional depth recurrence, cutting long-context error sharply over rotary Transformers. On position-free attention, smoothing keys with Hadamard mixing enables an asymmetric 1.5-bit key and 2-bit value cache that cuts memory 8.7× while holding 100% exact recall.',
      metaLabel: 'Focus',
      metaValue: 'Linear layers · Asymmetric compact cache',
    },
  },
  {
    id: 'isobit',
    name: 'IsoBit',
    summary:
      'Reads raw bytes on an adaptive surprise clock with cached lattice lookups, beating fixed word tables with lower memory.',
    sandboxUrl: `${AI_EXPLORER_URL}/#isobit`,
    pdfUrl: '/papers/IsoBit_ProperInformationTime_v1.pdf',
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
      header: 'ISOBIT · ADAPTIVE BYTE PACING & ENGRAM',
      body: 'Fixed word dictionaries split rare spellings and math digits awkwardly. IsoBit reads raw bytes directly, gliding over predictable text while slowing down for surprising symbols, paired with a single-launch Layer-2 lattice memory lookup. In unified scaling checks, it beats matched word-table models by 0.21 bits per byte with zero fill-in-the-middle cursor penalty and lower memory use.',
      metaLabel: 'Focus',
      metaValue: 'Adaptive byte clock · Lattice pattern lookup',
    },
  },
  {
    id: 'equinox',
    name: 'Equinox',
    summary:
      'Verifies drafted word blocks in parallel with bit-exact answers and norm-damped training that doubles long-context retrieval.',
    sandboxUrl: `${AI_EXPLORER_URL}/#equinox`,
    pdfUrl: '/papers/Equinox_ExactDecode_v1.pdf',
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
      body: 'Language models normally generate one token per step while GPU compute waits on memory. Equinox verifies drafted blocks in parallel—including self-speculative drafting from an early reasoning loop—with locked addition order so zero answers drift. Pairing this with norm-damped polar updates keeps narrow reasoning circuits stable and more than doubles zero-shot 4K needle retrieval (21.2% vs. 9.1%) at negligible training cost.',
      metaLabel: 'Focus',
      metaValue: 'Exact parallel decode · Basin-safe training',
    },
  },
];
