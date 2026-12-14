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
  BjjNode,
  LinkType,
  NodeTypeConfig,
  Perspective,
  Proficiency,
} from '../types/graph';
import { BJJ_NODE_DE } from './bjjDe';
import { Language, TRANSLATIONS, Translations } from './translations';

const STORAGE_KEY = 'matgraph-lang';

// Cache original English default fields so user-edited custom names/descriptions are never overwritten
const DEFAULT_ORIGINAL_MAP = new Map(
  buildDefaultDataset().nodes.map((n) => [n.id, { name: n.name, description: n.description }]),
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
  getNodeDisplayAliases: (node: BjjNode) => string[];
  getNodeSearchAliases: (node: BjjNode) => string[];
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
        const orig = DEFAULT_ORIGINAL_MAP.get(node.id);
        // Only apply German catalog name if user hasn't renamed this default node
        if (de && (!orig || node.name === orig.name)) {
          return de.name;
        }
      }
      return node.name;
    };

    const getNodeDescription = (node: BjjNode): string => {
      if (lang === 'de') {
        const de = BJJ_NODE_DE[node.id];
        const orig = DEFAULT_ORIGINAL_MAP.get(node.id);
        if (de && (!orig || node.description === orig.description)) {
          return de.description;
        }
      }
      return node.description;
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
      // Include both English & German names/aliases so bilingual search ALWAYS works!
      const set = new Set<string>([...node.aliases, de.name, ...(de.aliases ?? [])]);
      return Array.from(set);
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

    const getLinkShortLabel = (lt: LinkType): string =>
      t.taxonomy.linkTypes[lt]?.shortLabel ?? LINK_TYPE_META[lt].shortLabel;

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
      getNodeDisplayAliases,
      getNodeSearchAliases,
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
