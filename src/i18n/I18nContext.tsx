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
import { LANGUAGE_PACK_MAP, LanguagePack, SUPPORTED_LANGUAGES } from './registry';
import { Language, Translations } from './translations';

const STORAGE_KEY = 'matgraph-lang';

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

// Pre-index localized edge lookup maps per registered language pack
const EDGE_OVERLAY_BY_LANG = new Map<
  Language,
  Map<string, { label: string; condition?: string }>
>();
for (const pack of SUPPORTED_LANGUAGES) {
  if (pack.catalogOverlay?.edges) {
    EDGE_OVERLAY_BY_LANG.set(
      pack.code,
      new Map(
        pack.catalogOverlay.edges.map(([source, target, label, condition], index) => [
          `edge-${source}--${target}--${index}`,
          { label, condition },
        ]),
      ),
    );
  }
}

function detectInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved && LANGUAGE_PACK_MAP.has(saved)) return saved;

    const browserPref = (navigator.language || '').slice(0, 2).toLowerCase() as Language;
    if (LANGUAGE_PACK_MAP.has(browserPref)) return browserPref;
  } catch {
    // Ignore storage/navigator errors
  }
  return SUPPORTED_LANGUAGES[0].code;
}

interface I18nContextValue {
  lang: Language;
  activePack: LanguagePack;
  supportedLanguages: LanguagePack[];
  setLang: (lang: Language) => void;
  cycleLang: () => void;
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
  getTypeDescription: (cfg: NodeTypeConfig | undefined, fallbackId: string) => string;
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
    if (!LANGUAGE_PACK_MAP.has(next)) return;
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const cycleLang = useCallback(() => {
    const idx = SUPPORTED_LANGUAGES.findIndex((p) => p.code === lang);
    const nextPack = SUPPORTED_LANGUAGES[(idx + 1) % SUPPORTED_LANGUAGES.length];
    setLang(nextPack.code);
  }, [lang, setLang]);

  const value = useMemo<I18nContextValue>(() => {
    const activePack = LANGUAGE_PACK_MAP.get(lang) ?? SUPPORTED_LANGUAGES[0];
    const t = activePack.translations;
    const nodeOverlay = activePack.catalogOverlay?.nodes;
    const detailsOverlay = activePack.catalogOverlay?.details;
    const edgeOverlay = EDGE_OVERLAY_BY_LANG.get(activePack.code);

    const getNodeDisplayName = (node: BjjNode): string => {
      const loc = nodeOverlay?.[node.id];
      const orig = DEFAULT_NODE_ORIGINAL.get(node.id);
      if (loc && (!orig || node.name === orig.name)) {
        return loc.name;
      }
      return node.name;
    };

    const getNodeDescription = (node: BjjNode): string => {
      const loc = nodeOverlay?.[node.id];
      const orig = DEFAULT_NODE_ORIGINAL.get(node.id);
      if (loc && (!orig || node.description === orig.description)) {
        return loc.description;
      }
      return node.description;
    };

    const getNodeCues = (node: BjjNode): string[] => {
      const loc = detailsOverlay?.[node.id];
      const orig = DEFAULT_NODE_ORIGINAL.get(node.id);
      if (loc && (!orig || node.cues.join('\n') === orig.cuesKey)) {
        return loc.cues;
      }
      return node.cues;
    };

    const getNodeMistakes = (node: BjjNode): string[] => {
      const loc = detailsOverlay?.[node.id];
      const orig = DEFAULT_NODE_ORIGINAL.get(node.id);
      if (loc && (!orig || node.mistakes.join('\n') === orig.mistakesKey)) {
        return loc.mistakes;
      }
      return node.mistakes;
    };

    const getNodeDisplayAliases = (node: BjjNode): string[] => {
      const loc = nodeOverlay?.[node.id];
      if (loc?.aliases) {
        const merged = new Set<string>([...loc.aliases, ...node.aliases]);
        merged.delete(loc.name);
        return Array.from(merged);
      }
      return node.aliases;
    };

    const getNodeSearchAliases = (node: BjjNode): string[] => {
      const set = new Set<string>(node.aliases);
      for (const pack of SUPPORTED_LANGUAGES) {
        const loc = pack.catalogOverlay?.nodes?.[node.id];
        if (loc) {
          set.add(loc.name);
          loc.aliases?.forEach((a) => set.add(a));
        }
      }
      return Array.from(set);
    };

    const getLinkShortLabel = (lt: LinkType): string =>
      t.taxonomy.linkTypes[lt]?.shortLabel ?? LINK_TYPE_META[lt].shortLabel;

    const getEdgeLabel = (edge: BjjEdge): string => {
      const loc = edgeOverlay?.get(edge.id);
      const orig = DEFAULT_EDGE_ORIGINAL.get(edge.id);
      if (loc && (!orig || (edge.label ?? '') === orig.label)) {
        return loc.label;
      }
      return edge.label || getLinkShortLabel(edge.type);
    };

    const getEdgeCondition = (edge: BjjEdge): string | undefined => {
      const loc = edgeOverlay?.get(edge.id);
      const orig = DEFAULT_EDGE_ORIGINAL.get(edge.id);
      if (loc?.condition && (!orig || (edge.condition ?? '') === orig.condition)) {
        return loc.condition;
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

    const getTypeDescription = (cfg: NodeTypeConfig | undefined, fallbackId: string): string => {
      if (cfg?.isCustom) return cfg.description;
      return t.taxonomy.nodeTypes[cfg?.id ?? fallbackId]?.description ?? cfg?.description ?? '';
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
      activePack,
      supportedLanguages: SUPPORTED_LANGUAGES,
      setLang,
      cycleLang,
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
      getTypeDescription,
      getLinkLabel,
      getLinkShortLabel,
      getProficiencyLabel,
      getPerspectiveMeta,
      getBeltLabel,
      getShapeLabel,
    };
  }, [lang, setLang, cycleLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside LanguageProvider');
  return ctx;
}
