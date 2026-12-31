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
  body: "Independent physics, chemistry, and public-data checks of biological hypotheses from Anthropic's Genome Gazing catalog. Two earlier studies (bacterial tryptophan iodination and human mRNA scar cleavage) were formally retracted after a code audit. Open any question mark below for a plain summary of each active test and its limits.",
  metaLabel: 'Scope',
  metaValue: '9 active preprints · 3 tool case studies',
};

export const CONJECTURE_STUDIES: readonly ConjectureStudy[] = [
  {
    id: 'phage-12aa-split-inteins',
    topicLabel: 'Viral Proteins',
    title: 'Viral tags snap protein scissors?',
    verdicts: [{ key: 'phage-split-inteins', label: 'Narrowed', tone: 'constrained' }],
    filterBuckets: ['constrained'],
    summaryNote: 'Tags fit pockets; catalysis unproven',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/thumb_phage_split_inteins.png',
    fullFigureSrc: '/conjectures/conj306_split_inteins.png',
    thumbnailAlt:
      '3D protein modeling chart showing short viral tags fitting into split-intein pockets compared with control sequences.',
    popover: {
      header: 'VIRAL SPLIT-PROTEIN SCISSORS',
      body: 'Structural modeling shows short viral tags fit into pre-folded partner pockets better than scrambled sequences. However, paired socket specificity across families was not statistically significant, and earlier quantum catalysis claims were removed after accounting for proton-transfer costs. Direct lab tests are needed to prove active splicing.',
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
    verdicts: [{ key: 'cnidarian-k-channels', label: 'Narrowed', tone: 'constrained' }],
    filterBuckets: ['constrained'],
    summaryNote: 'Pore shape matches; selectivity untested',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/thumb_cnidarian_k_channels.png',
    fullFigureSrc: '/conjectures/conj271_cnidarian_kglur.png',
    thumbnailAlt:
      '3D ion-channel structure chart comparing jellyfish and coral nerve pores against classic potassium channel geometry.',
    popover: {
      header: 'JELLYFISH POTASSIUM CHANNELS',
      body: 'Three-dimensional structural checks show jellyfish and coral nerve proteins form symmetric four-part pores resembling potassium-channel geometry. Earlier ion-selectivity and peptide-docking analyses were removed after code audits uncovered negative-control failures. Whether these pores truly select potassium or bind signaling peptides remains untested.',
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
    summaryNote: 'Truncated calcium-binding heart protein',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/thumb_human_srl_frameshift.png',
    fullFigureSrc: '/conjectures/conj281_srl_biophysics.png',
    thumbnailAlt:
      'Human genetics and polymer simulation chart analyzing the human sarcalumenin heart-gene frameshift.',
    popover: {
      header: 'HUMAN HEART-GENE SPELLING SHIFT',
      body: 'A common human DNA spelling shift shortens a calcium-storing heart protein and removes acidic binding repeats. Public human genetics cohorts link this variant to faster heart rates and thicker heart walls, while archaic hominin genomes lacked it. Earlier RNA-folding splicing claims were removed after a code audit.',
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
    id: 'human-linc03112-microprotein',
    topicLabel: 'Hidden Genes',
    title: 'Noncoding RNA hides a mini-protein?',
    verdicts: [{ key: 'linc03112-microprotein', label: 'Narrowed', tone: 'constrained' }],
    filterBuckets: ['constrained'],
    summaryNote: 'Conserved short gene; pump fit unproven',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/thumb_linc03112_microprotein.png',
    fullFigureSrc: '/conjectures/conj25_linc03112_serca2.png',
    thumbnailAlt:
      'Evolutionary sequence and 3D membrane-groove chart analyzing a conserved vertebrate microprotein.',
    popover: {
      header: 'HIDDEN VERTEBRATE MINI-PROTEIN',
      body: 'Across vertebrates, a short protein sequence stays conserved inside an RNA transcript labeled noncoding. However, earlier claims that a single primate change creates a start-site hairpin did not survive cross-species and statistical checks. Static 3D modeling also cannot confirm specific calcium-pump binding over unrelated controls.',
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
    id: 'sleep-mri-brain-waves',
    topicLabel: 'Brain Imaging',
    title: 'Can sleep MRI catch brain waves?',
    verdicts: [{ key: 'sleep-mri', label: 'Ruled out', tone: 'falsified' }],
    filterBuckets: ['falsified'],
    summaryNote: 'Scanner drift wipes out claimed signal',
    metricTone: 'falsified',
    thumbnailSrc: '/conjectures/thumb_sleep_mri.png',
    fullFigureSrc: '/conjectures/conj233_152_audit.png',
    thumbnailAlt:
      'Chart testing sleep MRI brain-wave signals after removing slice-by-slice magnetic drift.',
    popover: {
      header: 'SLEEP MRI BRAIN-WAVE CHECK',
      body: 'In public sleep brain scans, removing slice-by-slice magnetic scanner drift removes the claimed brain-wave phase signal. Stronger raw signal also appears in fluid spaces and outer scalp, though normalizing by noise changes that ordering. Standard cortical models remain too noisy to prove direct neural-wave detection.',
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
      body: 'In large family mutation records, short DNA duplication hotspots trace strongly to mothers. These clusters gather tightly where neighboring gene tails meet. Because parental ages track closely together, primary tests cannot cleanly separate a maternal-age effect alone.',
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
    summaryNote: 'Active-site fold matches; docking weak',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/conj292_erfad_qm.png',
    fullFigureSrc: '/conjectures/conj292_erfad_qm.png',
    thumbnailAlt:
      '3D structure and quantum chemistry audit of how a human kidney enzyme might bind tryptophan and add bromine.',
    popover: {
      header: 'HUMAN KIDNEY ENZYME & BROMINE',
      body: 'Structural alignment shows this human kidney enzyme resembles bacterial bromine-adding enzymes. However, top-ranked peptide docking poses fail to position the target ring cleanly, and circular cluster calculations were removed. After accounting for reagent formation costs in water, the claimed energy advantage narrows sharply.',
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
    verdicts: [{ key: 'split-proteins', label: 'Narrowed', tone: 'constrained' }],
    filterBuckets: ['constrained'],
    summaryNote: 'Partner sockets fit; solubility neutral',
    metricTone: 'constrained',
    thumbnailSrc: '/conjectures/conj170_complementation.png',
    fullFigureSrc: '/conjectures/conj170_complementation.png',
    thumbnailAlt:
      '3D protein modeling chart testing how split bacterial protein sockets pair with natural tags and controls.',
    popover: {
      header: 'SPLIT BACTERIAL PROTEIN HALVES',
      body: 'Three-dimensional modeling shows natural bacterial sockets pair cleanly with matching tags while rejecting scrambled controls. However, earlier zero-input design claims were removed after auditing a prompt leak, and pooled socket solubility differences were not statistically significant. An earlier natural sulfur-bridge loss claim was also retracted.',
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
      body: 'Cross-checking public gene-expression and DNA sequencing archives shows samples sharing one standard mouse colon-cancer label split into multiple distinct tumor lineages, including mislabeled breast and unrelated lines. DNA repair signatures also point the main line toward connective tissue rather than colon lining.',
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
