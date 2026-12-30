import type { PopoverSpec } from './projects.ts';

export type VerdictTone = 'corroborated' | 'hybrid' | 'constrained' | 'falsified';

export type VerdictFilter = 'all' | 'corroborated' | 'constrained' | 'falsified';

export interface VerdictBadge {
  key: string;
  label: string;
  tone: VerdictTone;
}

export interface ConjectureLink {
  label: string;
  href: string;
  kind: 'pdf' | 'tool' | 'figure';
}

export interface ConjectureStudy {
  id: string;
  topicLabel: string;
  title: string;
  verdicts: readonly VerdictBadge[];
  filterBuckets: readonly Exclude<VerdictFilter, 'all'>[];
  summaryNote: string;
  metricTone: VerdictTone;
  thumbnailSrc: string;
  fullFigureSrc: string;
  thumbnailAlt: string;
  popover: PopoverSpec;
  links: readonly ConjectureLink[];
}

export const BIOLOGY_CHECKS_SOURCE_POPOVER: PopoverSpec = {
  header: 'INDEPENDENT BIOLOGY CHECKS',
  body: "Independent physics, chemistry, and public-data checks of biological hypotheses from Anthropic's Genome Gazing catalog. Open any question mark below for a plain summary of the hypothesis, test method, and limits. Click any chart to zoom in.",
  metaLabel: 'Scope',
  metaValue: 'Physics, chemistry & public-data audits',
};

export const CONJECTURE_STUDIES: readonly ConjectureStudy[] = [
  {
    id: 'phage-12aa-split-inteins',
    topicLabel: 'Viral Proteins',
    title: 'Viral tags snap protein scissors?',
    verdicts: [{ key: 'phage-split-inteins', label: 'Confirmed', tone: 'corroborated' }],
    filterBuckets: ['corroborated'],
    summaryNote: 'Short viral tags fit partner pockets',
    metricTone: 'corroborated',
    thumbnailSrc: '/conjectures/thumb_phage_split_inteins.png',
    fullFigureSrc: '/conjectures/conj306_split_inteins.png',
    thumbnailAlt:
      '3D protein and quantum chemistry chart showing short viral tags fitting into split-intein pockets and lowering the cutting barrier.',
    popover: {
      header: 'VIRAL SPLIT-PROTEIN SCISSORS',
      body: 'In natural viral systems, a short protein tag snaps into a pre-folded partner pocket to assemble active protein scissors. Quantum chemistry confirms the cutting reaction becomes far easier once paired, while scrambled tags and incomplete control pockets fail to assemble.',
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture306_Phage_12aa_SplitInteins.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj306_split_inteins.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'cnidarian-potassium-channels',
    topicLabel: 'Marine Neurobiology',
    title: 'Jellyfish inverted potassium channels?',
    verdicts: [{ key: 'cnidarian-k-channels', label: 'Confirmed', tone: 'corroborated' }],
    filterBuckets: ['corroborated'],
    summaryNote: 'Matches potassium pore geometry',
    metricTone: 'corroborated',
    thumbnailSrc: '/conjectures/thumb_cnidarian_k_channels.png',
    fullFigureSrc: '/conjectures/conj271_cnidarian_kglur.png',
    thumbnailAlt:
      '3D ion-channel and quantum chemistry chart comparing jellyfish and sea-anemone nerve pores against potassium channels.',
    popover: {
      header: 'JELLYFISH POTASSIUM CHANNELS',
      body: 'Three-dimensional modeling shows these jellyfish and coral nerve proteins assemble into symmetric four-part pores matching classic potassium selectivity filters. Quantum chemistry confirms a strong preference for potassium over sodium, and docking favors short signaling peptides over glutamate.',
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture271_Cnidarian_LigandGated_K_Channels.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj271_cnidarian_kglur.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'human-srl-cardiac-frameshift',
    topicLabel: 'Heart Genetics',
    title: 'Heart-gene shift cuts calcium storage?',
    verdicts: [{ key: 'srl-frameshift', label: 'Narrowed', tone: 'constrained' }],
    filterBuckets: ['constrained'],
    summaryNote: 'Reduced cardiac calcium buffering',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/thumb_human_srl_frameshift.png',
    fullFigureSrc: '/conjectures/conj281_srl_biophysics.png',
    thumbnailAlt:
      'Genetics, RNA folding, and polymer simulation chart analyzing the human sarcalumenin heart-gene frameshift.',
    popover: {
      header: 'HUMAN HEART-GENE SPELLING SHIFT',
      body: 'A common human DNA spelling shift shortens a calcium-storing heart protein and lowers transcript levels, reducing cellular calcium buffering. Public human genetics cohorts link this variant to faster heart rates and thicker heart walls, while archaic hominin genomes did not carry it.',
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture281_Human_SRL_Cardiac_Frameshift.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj281_srl_biophysics.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'bacterial-trp-iodination',
    topicLabel: 'Microbial Chemistry',
    title: 'How marine bacteria add iodine?',
    verdicts: [{ key: 'trp-iodination', label: 'Narrowed', tone: 'constrained' }],
    filterBuckets: ['constrained'],
    summaryNote: 'Enzyme-steered binding pocket',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/thumb_bacterial_trp_iodination.png',
    fullFigureSrc: '/conjectures/conj136_trp_iodination.png',
    thumbnailAlt:
      'Quantum chemistry and 3D binding-pocket chart testing spontaneous vs. enzymatic tryptophan iodination in marine bacteria.',
    popover: {
      header: 'MARINE BACTERIA & IODINE CHEMISTRY',
      body: 'Quantum chemistry checks show these bacterial sugar-binding pockets are not unusually reactive toward spontaneous iodine addition on their own. Instead, genome neighborhood scans point to a nearby halogenating enzyme, after which the bulky iodine reshapes the pocket to favor xylose over glucose.',
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture136_Bacterial_Trp_Iodination.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj136_trp_iodination.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'human-linc03112-microprotein',
    topicLabel: 'Hidden Genes',
    title: 'Noncoding RNA hides a mini-protein?',
    verdicts: [{ key: 'linc03112-microprotein', label: 'Narrowed', tone: 'constrained' }],
    filterBuckets: ['constrained'],
    summaryNote: 'Preserved across vertebrate lineages',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/thumb_linc03112_microprotein.png',
    fullFigureSrc: '/conjectures/conj25_linc03112_serca2.png',
    thumbnailAlt:
      'Evolutionary, 3D membrane-groove, and RNA folding chart analyzing a conserved microprotein across vertebrates.',
    popover: {
      header: 'HIDDEN VERTEBRATE MINI-PROTEIN',
      body: 'Across vertebrate species, a short hidden protein sequence remains strongly conserved inside an RNA transcript labeled noncoding, and silent primate changes fold a hairpin over its start site that may tune production. Static 3D checks alone cannot yet prove exclusive calcium-pump binding.',
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture25_Human_LINC03112_SERCA2_Microprotein.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj25_linc03112_serca2.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'human-mitd1-mrna-scars',
    topicLabel: 'RNA Repair',
    title: 'How a human protein scars mRNA?',
    verdicts: [{ key: 'mitd1-mrna-scars', label: 'Narrowed', tone: 'constrained' }],
    filterBuckets: ['constrained'],
    summaryNote: 'Protein-linked RNA cleavage pocket',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/thumb_human_mitd1_scars.png',
    fullFigureSrc: '/conjectures/conj322_mitd1_mrna_scars.png',
    thumbnailAlt:
      '3D protein structure, quantum docking, and human RNA-sequencing chart testing protein-dependent messenger RNA scars.',
    popover: {
      header: 'HUMAN PROTEIN MRNA SCARS',
      body: 'Re-checking human RNA sequencing confirms that patterned message scars drop sharply when this human protein is silenced, ruling out bacterial contamination. Structural geometry shows the originally proposed cleft is too wide to cut directly, pointing instead to a smaller charged side pocket that fits RNA cleanly.',
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture322_Human_MITD1_mRNA_Scars.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj322_mitd1_mrna_scars.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'sleep-mri-brain-waves',
    topicLabel: 'Brain Imaging',
    title: 'Can sleep MRI catch brain waves?',
    verdicts: [{ key: 'sleep-mri', label: 'Ruled out', tone: 'falsified' }],
    filterBuckets: ['falsified'],
    summaryNote: 'Scanner drift explains claimed signal',
    metricTone: 'falsified',
    thumbnailSrc: '/conjectures/thumb_sleep_mri.png',
    fullFigureSrc: '/conjectures/conj233_152_audit.png',
    thumbnailAlt:
      'Chart testing sleep MRI brain-wave signals after removing slice-by-slice magnetic drift.',
    popover: {
      header: 'SLEEP MRI BRAIN-WAVE CHECK',
      body: 'In public sleep brain scans, removing routine slice-by-slice magnetic scanner drift eliminates the claimed brain-wave signal completely. Even stronger false oscillations appear in the outer scalp and surrounding air, ruling out direct neural-wave detection in that dataset.',
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture233_152_MRI_and_MaternalDuplications.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj233_152_audit.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'maternal-dna-duplications',
    topicLabel: 'Human Genetics',
    title: 'Maternal DNA duplication hotspots?',
    verdicts: [{ key: 'maternal-dna', label: 'Confirmed', tone: 'corroborated' }],
    filterBuckets: ['corroborated'],
    summaryNote: 'Strongly maternal repeat hotspots',
    metricTone: 'corroborated',
    thumbnailSrc: '/conjectures/thumb_maternal_dna.png',
    fullFigureSrc: '/conjectures/conj233_152_audit.png',
    thumbnailAlt:
      'Human genetics chart showing maternal share of short DNA duplication hotspots and clustering at gene ends.',
    popover: {
      header: 'MATERNAL DNA DUPLICATION HOTSPOTS',
      body: "In large family mutation records, hotspots of short repeated DNA duplications overwhelmingly trace to mothers and cluster tightly where neighboring gene tails meet. Because mothers' and fathers' ages track closely together, separating maternal age effects alone remains statistically underpowered.",
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture233_152_MRI_and_MaternalDuplications.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj233_152_audit.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'human-kidney-enzyme-bromination',
    topicLabel: 'Enzyme Chemistry',
    title: 'How a kidney enzyme adds bromine?',
    verdicts: [{ key: 'erfad-enzyme', label: 'Narrowed', tone: 'constrained' }],
    filterBuckets: ['constrained'],
    summaryNote: 'Matches bacterial active site',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/conj292_erfad_qm.png',
    fullFigureSrc: '/conjectures/conj292_erfad_qm.png',
    thumbnailAlt:
      '3D structure and quantum chemistry chart testing how a human kidney enzyme binds tryptophan and adds bromine.',
    popover: {
      header: 'HUMAN KIDNEY ENZYME & BROMINE',
      body: 'Structural alignment shows this human kidney enzyme closely mirrors bacterial bromine-adding enzymes, and quantum tests confirm the pocket favors bromination at the proposed ring position. However, a cofactor partially obstructs entry and disease-linked mutations disturb the folded core.',
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture292_HumanERFAD_Trp6Bromination_QM.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj292_erfad_qm.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'hippo-mini-antibodies',
    topicLabel: 'Animal Immunity',
    title: 'Do hippos make mini-antibodies?',
    verdicts: [{ key: 'hippo-antibodies', label: 'Narrowed', tone: 'constrained' }],
    filterBuckets: ['constrained'],
    summaryNote: 'Partway toward mini-antibodies',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/conj111_biophysics.png',
    fullFigureSrc: '/conjectures/conj111_biophysics.png',
    thumbnailAlt:
      '3D antibody modeling chart comparing hippo immune chains against llama mini-antibodies and conventional antibodies.',
    popover: {
      header: 'HIPPO MINI-ANTIBODY PHYSICS',
      body: 'Structural comparisons show hippo immune chains shrink sticky exposed patches and lengthen shielding loops partway toward llama single-chain antibodies. Unlike llama mini-antibodies, however, hippo chains trade away fold stability to stay dissolved in water, placing them between standard and single-chain designs.',
      metaLabel: 'Tool',
      metaValue: 'ThermoAb case study',
    },
    links: [
      {
        label: 'ThermoAb ↗',
        href: 'https://thermoab.dev',
        kind: 'tool',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj111_biophysics.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'human-mrna-stitching',
    topicLabel: 'Cell Defense',
    title: 'Where cells stitch broken mRNA?',
    verdicts: [{ key: 'mrna-stitching', label: 'Confirmed', tone: 'corroborated' }],
    filterBuckets: ['corroborated'],
    summaryNote: 'Real cellular cuts on RNA stems',
    metricTone: 'corroborated',
    thumbnailSrc: '/conjectures/thumb_mrna_stitching.png',
    fullFigureSrc: '/conjectures/conj288_26_rna_physics.png',
    thumbnailAlt:
      'RNA folding chart showing cellular cut signals and stem-tethered human messenger RNA stitching sites.',
    popover: {
      header: 'CELLULAR MRNA STITCHING SITES',
      body: 'Direct-RNA sequencing that avoids lab copying enzymes confirms genuine cellular cleavage at active human junctions, ruling out copying artifacts. Stitched junctions also cluster strongly on paired RNA stems that hold both broken ends close together for repair.',
      metaLabel: 'Tool',
      metaValue: 'ThermoRNA case study',
    },
    links: [
      {
        label: 'ThermoRNA ↗',
        href: 'https://thermorna.com',
        kind: 'tool',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj288_26_rna_physics.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'ancient-rna-splicing-switch',
    topicLabel: 'Ancient Microbes',
    title: 'Does ancient RNA flip its own switch?',
    verdicts: [{ key: 'ancient-rna-switch', label: 'Ruled out', tone: 'falsified' }],
    filterBuckets: ['falsified'],
    summaryNote: 'Needs helper proteins to switch',
    metricTone: 'falsified',
    thumbnailSrc: '/conjectures/thumb_ancient_rna.png',
    fullFigureSrc: '/conjectures/conj288_26_rna_physics.png',
    thumbnailAlt:
      'RNA folding chart showing why an ancient chemical RNA edit fails to flip its splicing switch without helper proteins.',
    popover: {
      header: 'ANCIENT MICROBE RNA SWITCH',
      body: 'A single chemical edit in ancient microbial RNA was proposed to flip its own splicing shape without assistance. Full thermodynamic folding across natural sequences and shuffled controls shows the edit does not flip the structure on its own at cellular temperatures, so helper proteins are still needed.',
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture288_Archaeal_tRNATyr_Psi35_Switch.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj288_26_rna_physics.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'microbial-protein-zippers',
    topicLabel: 'Microbial Proteins',
    title: 'Do microbial proteins zip like DNA?',
    verdicts: [{ key: 'microbial-zippers', label: 'Ruled out', tone: 'falsified' }],
    filterBuckets: ['constrained', 'falsified'],
    summaryNote: 'Too weak for standalone pairing',
    metricTone: 'falsified',
    thumbnailSrc: '/conjectures/conj45_188_thermodynamics.png',
    fullFigureSrc: '/conjectures/conj45_188_thermodynamics.png',
    thumbnailAlt:
      'Protein pairing chart comparing alignment energy, mismatch penalties, and clumping risk in virus and gut-bacteria proteins.',
    popover: {
      header: 'MICROBIAL PROTEIN ZIPPERS',
      body: 'Water and charge simulations test whether repetitive microbial proteins pair selectively like DNA strands. Marine virus chains prefer one alignment register but bind much more weakly than DNA and risk clumping, while tested gut-bacteria hairpins stay dissolved rather than zipping together.',
      metaLabel: 'Tool',
      metaValue: 'ThermoIDP case study',
    },
    links: [
      {
        label: 'ThermoIDP ↗',
        href: 'https://thermoidp.com',
        kind: 'tool',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj45_188_thermodynamics.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'bacterial-split-proteins',
    topicLabel: 'Bacterial Proteins',
    title: 'Bacterial proteins snap like Lego?',
    verdicts: [{ key: 'split-proteins', label: 'Confirmed', tone: 'corroborated' }],
    filterBuckets: ['corroborated'],
    summaryNote: 'Specific split-protein assembly',
    metricTone: 'corroborated',
    thumbnailSrc: '/conjectures/conj170_complementation.png',
    fullFigureSrc: '/conjectures/conj170_complementation.png',
    thumbnailAlt:
      '3D protein modeling chart showing split bacterial protein halves snapping together and stabilized by a sulfur staple.',
    popover: {
      header: 'SPLIT BACTERIAL PROTEIN HALVES',
      body: 'Three-dimensional modeling shows matching bacterial protein sockets and natural partner tags assemble cleanly while rejecting scrambled controls and mismatched protein families. A built-in sulfur bridge also stabilizes short empty sockets until their partner arrives.',
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture170_Bacterial_SplitJellyRoll_Complementation.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj170_complementation.png',
        kind: 'figure',
      },
    ],
  },
  {
    id: 'mouse-mc38-tumor-identity',
    topicLabel: 'Cancer Genetics',
    title: 'Hidden lineages in lab tumor samples?',
    verdicts: [{ key: 'mc38-identity', label: 'Confirmed', tone: 'corroborated' }],
    filterBuckets: ['corroborated'],
    summaryNote: 'Mixed tumor lineages detected',
    metricTone: 'corroborated',
    thumbnailSrc: '/conjectures/conj290_mc38_audit.png',
    fullFigureSrc: '/conjectures/conj290_mc38_audit.png',
    thumbnailAlt:
      'Cancer genetics chart separating public mouse tumor samples into distinct groups and tracing DNA scars to connective tissue.',
    popover: {
      header: 'PUBLIC MOUSE TUMOR IDENTITY AUDIT',
      body: 'Cross-checking public gene-expression and DNA sequencing archives shows samples sharing one standard mouse colon-cancer label actually split into multiple distinct tumor lineages, including mislabeled breast and unrelated lines. DNA repair signatures also trace the main line to connective tissue rather than colon lining.',
      metaLabel: 'Format',
      metaValue: 'Open PDF report & chart',
    },
    links: [
      {
        label: 'PDF ↗',
        href: '/conjectures/Conjecture290_Mouse_MC38_TumorIdentity_Audit.pdf',
        kind: 'pdf',
      },
      {
        label: 'Chart ↗',
        href: '/conjectures/conj290_mc38_audit.png',
        kind: 'figure',
      },
    ],
  },
];

export const VERDICT_TABS: readonly { id: VerdictFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'corroborated', label: 'Confirmed' },
  { id: 'constrained', label: 'Narrowed' },
  { id: 'falsified', label: 'Ruled out' },
];

export function filterConjectureStudies(filter: VerdictFilter): readonly ConjectureStudy[] {
  if (filter === 'all') {
    return CONJECTURE_STUDIES;
  }
  return CONJECTURE_STUDIES.filter((s) => s.filterBuckets.includes(filter));
}
