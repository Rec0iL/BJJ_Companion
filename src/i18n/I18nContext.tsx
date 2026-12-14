import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import {
  BELT_META,
  LINK_TYPE_META,
  PERSPECTIVE_META,
  PROFICIENCY_META,
} from '../constants/taxonomy';
import { buildDefaultDataset } from '../data/bjj';
import {
  BeltLevel,
  BjjEdge,
  BjjNode,
  LinkType,
  NodeTypeConfig,
  Perspective,
  Proficiency,
} from '../types/graph';
import { BJJ_NODE_DE } from './bjjDe';
import { BJJ_DETAILS_DE_PART1, NodeDetailsDe } from './bjjDetailsDePart1';
import { BJJ_DETAILS_DE_PART2 } from './bjjDetailsDePart2';
import { BJJ_DETAILS_DE_PART3 } from './bjjDetailsDePart3';
import { SEED_EDGE_DE } from './bjjEdgesDe';
import { Language, TRANSLATIONS, Translations } from './translations';

const STORAGE_KEY = 'matgraph-lang';

const BJJ_DETAILS_DE: Record<string, NodeDetailsDe> = {
  ...BJJ_DETAILS_DE_PART1,
  ...BJJ_DETAILS_DE_PART2,
  ...BJJ_DETAILS_DE_PART3,
};

const DEFAULT_DATASET_CACHE = buildDefaultDataset();

// Cache original English default fields so user-edited custom text is never overwritten
const DEFAULT_NODE_ORIGINAL = new Map(
  DEFAULT_DATASET_CACHE.nodes.map((n) => [
    n.id,
    {
      name: n.name,
      description: n.description,
      cuesKey: n.cues.join('\n'),
      mistakesKey: n.mistakes.join('\n'),
    },
  ]),
);

const DEFAULT_EDGE_ORIGINAL = new Map(
  DEFAULT_DATASET_CACHE.edges.map((e) => [
    e.id,
    { label: e.label ?? '', condition: e.condition ?? '' },
  ]),
);

const BJJ_EDGE_DE_BY_ID = new Map(
  SEED_EDGE_DE.map(([source, target, label, condition], index) => [
    `edge-${source}--${target}--${index}`,
    { label, condition },
  ]),
);

function detectInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'de') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

interface I18nContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: Translations;
  getNodeDisplayName: (node: BjjNode) => string;
  getNodeDescription: (node: BjjNode) => string;
  getNodeCues: (node: BjjNode) => string[];
  getNodeMistakes: (node: BjjNode) => string[];
  getNodeDisplayAliases: (node: BjjNode) => string[];
  getNodeSearchAliases: (node: BjjNode) => string[];
  getEdgeLabel: (edge: BjjEdge) => string;
  getEdgeCondition: (edge: BjjEdge) => string | undefined;
  getTypeLabel: (cfg: NodeTypeConfig | undefined, fallbackId: string) => string;
  getTypeShortLabel: (cfg: NodeTypeConfig | undefined, fallbackId: string) => string;
  getLinkLabel: (lt: LinkType) => string;
  getLinkShortLabel: (lt: LinkType) => string;
  getProficiencyLabel: (p: Proficiency) => string;
  getPerspectiveMeta: (p: Perspective) => { label: string; badge: string };
  getBeltLabel: (b: BeltLevel) => string;
  getShapeLabel: (shape: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(detectInitialLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'de' : 'en');
  }, [lang, setLang]);

  const value = useMemo<I18nContextValue>(() => {
    const t = TRANSLATIONS[lang];

    const getNodeDisplayName = (node: BjjNode): string => {
      if (lang === 'de') {
        const de = BJJ_NODE_DE[node.id];
        const orig = DEFAULT_NODE_ORIGINAL.get(node.id);
        if (de && (!orig || node.name === orig.name)) {
          return de.name;
        }
      }
      return node.name;
    };

    const getNodeDescription = (node: BjjNode): string => {
      if (lang === 'de') {
        const de = BJJ_NODE_DE[node.id];
        const orig = DEFAULT_NODE_ORIGINAL.get(node.id);
        if (de && (!orig || node.description === orig.description)) {
          return de.description;
        }
      }
      return node.description;
    };

    const getNodeCues = (node: BjjNode): string[] => {
      if (lang === 'de') {
        const de = BJJ_DETAILS_DE[node.id];
        const orig = DEFAULT_NODE_ORIGINAL.get(node.id);
        if (de && (!orig || node.cues.join('\n') === orig.cuesKey)) {
          return de.cues;
        }
      }
      return node.cues;
    };

    const getNodeMistakes = (node: BjjNode): string[] => {
      if (lang === 'de') {
        const de = BJJ_DETAILS_DE[node.id];
        const orig = DEFAULT_NODE_ORIGINAL.get(node.id);
        if (de && (!orig || node.mistakes.join('\n') === orig.mistakesKey)) {
          return de.mistakes;
        }
      }
      return node.mistakes;
    };

    const getNodeDisplayAliases = (node: BjjNode): string[] => {
      if (lang === 'de') {
        const de = BJJ_NODE_DE[node.id];
        if (de?.aliases) {
          const merged = new Set<string>([...de.aliases, ...node.aliases]);
          merged.delete(de.name);
          return Array.from(merged);
        }
      }
      return node.aliases;
    };

    const getNodeSearchAliases = (node: BjjNode): string[] => {
      const de = BJJ_NODE_DE[node.id];
      if (!de) return node.aliases;
      const set = new Set<string>([...node.aliases, de.name, ...(de.aliases ?? [])]);
      return Array.from(set);
    };

    const getLinkShortLabel = (lt: LinkType): string =>
      t.taxonomy.linkTypes[lt]?.shortLabel ?? LINK_TYPE_META[lt].shortLabel;

    const getEdgeLabel = (edge: BjjEdge): string => {
      if (lang === 'de') {
        const de = BJJ_EDGE_DE_BY_ID.get(edge.id);
        const orig = DEFAULT_EDGE_ORIGINAL.get(edge.id);
        if (de && (!orig || (edge.label ?? '') === orig.label)) {
          return de.label;
        }
      }
      return edge.label || getLinkShortLabel(edge.type);
    };

    const getEdgeCondition = (edge: BjjEdge): string | undefined => {
      if (lang === 'de') {
        const de = BJJ_EDGE_DE_BY_ID.get(edge.id);
        const orig = DEFAULT_EDGE_ORIGINAL.get(edge.id);
        if (de?.condition && (!orig || (edge.condition ?? '') === orig.condition)) {
          return de.condition;
        }
      }
      return edge.condition;
    };

    const getTypeLabel = (cfg: NodeTypeConfig | undefined, fallbackId: string): string => {
      if (cfg?.isCustom) return cfg.label;
      return t.taxonomy.nodeTypes[cfg?.id ?? fallbackId]?.label ?? cfg?.label ?? fallbackId;
    };

    const getTypeShortLabel = (cfg: NodeTypeConfig | undefined, fallbackId: string): string => {
      if (cfg?.isCustom) return cfg.shortLabel;
      return t.taxonomy.nodeTypes[cfg?.id ?? fallbackId]?.shortLabel ?? cfg?.shortLabel ?? fallbackId;
    };

    const getLinkLabel = (lt: LinkType): string =>
      t.taxonomy.linkTypes[lt]?.label ?? LINK_TYPE_META[lt].label;

    const getProficiencyLabel = (p: Proficiency): string =>
      t.taxonomy.proficiency[p] ?? PROFICIENCY_META[p].label;

    const getPerspectiveMeta = (p: Perspective) =>
      t.taxonomy.perspective[p] ?? PERSPECTIVE_META[p];

    const getBeltLabel = (b: BeltLevel): string => t.taxonomy.belts[b] ?? BELT_META[b].label;

    const getShapeLabel = (shape: string): string => t.taxonomy.shapes[shape] ?? shape;

    return {
      lang,
      setLang,
      toggleLang,
      t,
      getNodeDisplayName,
      getNodeDescription,
      getNodeCues,
      getNodeMistakes,
      getNodeDisplayAliases,
      getNodeSearchAliases,
      getEdgeLabel,
      getEdgeCondition,
      getTypeLabel,
      getTypeShortLabel,
      getLinkLabel,
      getLinkShortLabel,
      getProficiencyLabel,
      getPerspectiveMeta,
      getBeltLabel,
      getShapeLabel,
    };
  }, [lang, setLang, toggleLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside LanguageProvider');
  return ctx;
}
