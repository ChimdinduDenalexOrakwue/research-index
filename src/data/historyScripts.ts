import type { LightboxVideo } from '../components/VideoLightbox.tsx';
import type { PopoverSpec } from './projects.ts';

export interface HistoryScriptLink {
  label: string;
  href: string;
}

export interface HistoryScriptVideoItem {
  id: string;
  tagLabel: string;
  caption: string;
  posterAlt: string;
  video: LightboxVideo;
  popover: PopoverSpec;
  links: readonly HistoryScriptLink[];
}

export const HISTORY_SCRIPT_VIDEOS: readonly HistoryScriptVideoItem[] = [
  {
    id: 'italian-cipher-1520',
    tagLabel: '1520 Cipher',
    caption: 'Statistical key recovery on 16th-century diplomatic letters',
    posterAlt: 'Renaissance cipher pair linking code 80 for Q to code 96 for U',
    video: {
      id: 'italian-cipher-1520',
      badgeLabel: '1520 Italian Cipher',
      title: 'Cracking a 500-Year-Old Secret Letter',
      duration: '3:32',
      slug: 'italian_cipher_1520',
      posterSrc: '/videos/italian_cipher_1520.jpg',
      videoUrl: '/videos/italian_cipher_1520.mp4?v=6dffa9f5',
      captionsSrc: '/videos/italian_cipher_1520.vtt',
    },
    popover: {
      header: '1520 ITALIAN SECRET LETTER · CIPHER CHECK',
      body: "Alfonso Cistarelli wrote coded diplomatic letters in 1520 using numbered symbols stepped systematically across the alphabet. Comparing letter-pair statistics against randomized alphabet shuffles validates the recovered key across a second independent letter while marking damaged symbols honestly as uncertain.",
      metaLabel: 'Paper · Method',
      metaValue: 'DOI 10.5281/zenodo.25826777 · Permutation controls',
    },
    links: [
      { label: '1520 Cipher paper', href: 'https://doi.org/10.5281/zenodo.25826777' },
    ],
  },
  {
    id: 'ancient-scripts-khipu',
    tagLabel: 'Ancient Scripts',
    caption: 'Statistical language controls on Inca khipus, Linear A, and cipher scripts',
    posterAlt: 'Side-by-side icons of knotted Inca khipus, Minoan Linear A, and Hamptonese marks',
    video: {
      id: 'ancient-scripts-khipu',
      badgeLabel: 'Ancient Scripts & Khipus',
      title: 'How Knotted Strings and Ancient Marks Hide Real Languages',
      duration: '3:23',
      slug: 'ancient_scripts_khipu',
      posterSrc: '/videos/ancient_scripts_khipu.jpg',
      videoUrl: '/videos/ancient_scripts_khipu.mp4?v=5d4e7692',
      captionsSrc: '/videos/ancient_scripts_khipu.vtt',
    },
    popover: {
      header: 'KNOTTED STRINGS & ANCIENT MARKS · CONTROLS',
      body: "Statistical controls separate true spoken-language structure from craft patterns or visual repetition. Tests across Inca knotted strings point to workshop color traditions rather than phonetic words, fair language comparisons separate undeciphered Linear A from deciphered Linear B Greek, and sensitivity checks show how a single repeated mark drives James Hampton's notebook rhythm.",
      metaLabel: 'Papers · Controls',
      metaValue: 'DOI 10.5281/zenodo.25245328 · 24414036',
    },
    links: [
      { label: 'Inka Khipu paper', href: 'https://doi.org/10.5281/zenodo.25245328' },
      { label: 'Short Notes', href: 'https://doi.org/10.5281/zenodo.24414036' },
    ],
  },
];
