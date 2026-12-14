import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Star, X } from 'lucide-react';
import { PROFICIENCY_META } from '../constants/taxonomy';
import { useI18n } from '../i18n/I18nContext';
import { BjjNode, NodeTypeConfig } from '../types/graph';
import { searchNodes } from '../utils/graphAlgorithms';

interface SearchModalProps {
  open: boolean;
  nodes: BjjNode[];
  typeMap: Map<string, NodeTypeConfig>;
  onSelect: (nodeId: string) => void;
  onClose: () => void;
}

const QUICK_CHIPS_EN = ['411', 'SLX', 'DLR', 'RNC', 'Kipping', 'Berimbolo', 'Kimura', 'Body Lock'];
const QUICK_CHIPS_DE = ['411', 'SLX', 'Rücken', 'Dreieck', 'Fersenhebel', 'Kniehebel', 'Upa', 'Kimura'];

export function SearchModal({ open, nodes, typeMap, onSelect, onClose }: SearchModalProps) {
  const {
    lang,
    t,
    getNodeDisplayName,
    getNodeDisplayAliases,
    getNodeSearchAliases,
    getNodeDescription,
    getTypeShortLabel,
    getProficiencyLabel,
    getPerspectiveMeta,
  } = useI18n();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const results = useMemo(
    () =>
      searchNodes(nodes, query, 40, {
        getName: getNodeDisplayName,
        getAliases: getNodeSearchAliases,
        getDescription: getNodeDescription,
      }),
    [nodes, query, getNodeDisplayName, getNodeSearchAliases, getNodeDescription],
  );

  if (!open) return null;

  const chips = lang === 'de' ? QUICK_CHIPS_DE : QUICK_CHIPS_EN;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0C0F14]/95 backdrop-blur-md safe-top safe-bottom">
      <div className="px-4 pt-3 pb-2 border-b border-[#222A36]">
        <div className="flex items-center gap-2 bg-[#131820] border border-[#2B3545] rounded-xl px-3 py-2.5">
          <Search className="w-4 h-4 text-[#8B95A5] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full bg-transparent text-sm text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#8B95A5] hover:text-[#EDEBE6]"
              aria-label={t.search.clearAria}
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="ml-1 px-2 py-1 text-xs font-medium text-[#8B95A5] hover:text-[#EDEBE6] border-l border-[#242D3B]"
          >
            {t.search.close}
          </button>
        </div>

        {!query && (
          <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto no-scrollbar pb-0.5">
            {chips.map((chip) => (
              <button
                key={chip}
                onClick={() => setQuery(chip)}
                className="shrink-0 px-2.5 py-1 rounded-full text-xs bg-[#161C26] border border-[#263040] text-[#B0B9C6] hover:border-[#3B82F6]/60 hover:text-[#EDEBE6]"
              >
                {chip}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto tactical-scroll px-3 py-2 space-y-1.5">
        {results.length === 0 ? (
          <div className="text-center py-14 text-sm text-[#8B95A5]">
            {t.search.noResults(query)}
          </div>
        ) : (
          results.map((node) => {
            const cfg = typeMap.get(node.type);
            const prof = PROFICIENCY_META[node.proficiency];
            const aliases = getNodeDisplayAliases(node);
            return (
              <button
                key={node.id}
                onClick={() => {
                  onSelect(node.id);
                  onClose();
                }}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-[#131820]/90 hover:bg-[#1B222E] border border-[#222A36] active:scale-[0.99] transition flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: cfg?.color ?? '#94A3B8' }}
                    />
                    <span className="font-medium text-sm text-[#EDEBE6] truncate">
                      {getNodeDisplayName(node)}
                    </span>
                    {node.proficiency === 'a-game' && (
                      <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37] shrink-0" />
                    )}
                  </div>
                  {aliases.length > 0 && (
                    <div className="text-[11px] text-[#7D8798] truncate mt-0.5 pl-4">
                      {t.search.aka} {aliases.slice(0, 4).join(' · ')}
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#1D2532] text-[#AEB7C4]">
                      {getTypeShortLabel(cfg, node.type)}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#1D2532] text-[#8B95A5]">
                      {getPerspectiveMeta(node.perspective).badge}
                    </span>
                  </div>
                  {node.proficiency !== 'unseen' && (
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded"
                      style={{ color: prof.color, backgroundColor: prof.bg }}
                    >
                      {getProficiencyLabel(node.proficiency)}
                    </span>
                  )}
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
