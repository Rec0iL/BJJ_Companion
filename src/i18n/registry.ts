import { BJJ_NODE_DE, NodeDeTranslation } from './bjjDe';
import { BJJ_DETAILS_DE_PART1, NodeDetailsDe } from './bjjDetailsDePart1';
import { BJJ_DETAILS_DE_PART2 } from './bjjDetailsDePart2';
import { BJJ_DETAILS_DE_PART3 } from './bjjDetailsDePart3';
import { EdgeDeTuple, SEED_EDGE_DE } from './bjjEdgesDe';
import { Language, TRANSLATIONS, Translations } from './translations';

export interface NodeLocaleOverlay {
  nodes?: Record<string, NodeDeTranslation>;
  details?: Record<string, NodeDetailsDe>;
  edges?: EdgeDeTuple[];
}

export interface LanguagePack {
  code: Language;
  shortCode: string;
  nativeName: string;
  translations: Translations;
  quickSearchChips: string[];
  catalogOverlay?: NodeLocaleOverlay;
}

const DE_DETAILS_COMBINED: Record<string, NodeDetailsDe> = {
  ...BJJ_DETAILS_DE_PART1,
  ...BJJ_DETAILS_DE_PART2,
  ...BJJ_DETAILS_DE_PART3,
};

/**
 * Central language registry.
 * To add a new language (e.g. 'pt', 'es', 'fr', 'ja'):
 * 1. Add the locale code to `Language` and its UI strings in `src/i18n/translations.ts`
 * 2. Append a new `LanguagePack` entry here (optionally with a `catalogOverlay`)
 * All UI switches, settings, search chips, and 3D labels update automatically.
 */
export const SUPPORTED_LANGUAGES: LanguagePack[] = [
  {
    code: 'en',
    shortCode: 'EN',
    nativeName: 'English',
    translations: TRANSLATIONS.en,
    quickSearchChips: ['411', 'SLX', 'DLR', 'RNC', 'Kipping', 'Berimbolo', 'Kimura', 'Body Lock'],
  },
  {
    code: 'de',
    shortCode: 'DE',
    nativeName: 'Deutsch',
    translations: TRANSLATIONS.de,
    quickSearchChips: ['411', 'SLX', 'Rücken', 'Dreieck', 'Fersenhebel', 'Kniehebel', 'Upa', 'Kimura'],
    catalogOverlay: {
      nodes: BJJ_NODE_DE,
      details: DE_DETAILS_COMBINED,
      edges: SEED_EDGE_DE,
    },
  },
];

export const LANGUAGE_PACK_MAP = new Map<Language, LanguagePack>(
  SUPPORTED_LANGUAGES.map((pack) => [pack.code, pack]),
);
