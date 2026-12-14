import { useMemo, useState } from 'react';
import { ArrowRight, Link2, Search, X } from 'lucide-react';
import { LINK_TYPE_META } from '../constants/taxonomy';
import { useI18n } from '../i18n/I18nContext';
import { BjjEdge, BjjNode, LinkType, Modality, NodeTypeConfig } from '../types/graph';
import { searchNodes } from '../utils/graphAlgorithms';

interface LinkExistingModalProps {
  open: boolean;
  anchorNode: BjjNode | null;
  allNodes: BjjNode[];
  typeMap: Map<string, NodeTypeConfig>;
  onSave: (edge: BjjEdge) => void;
  onClose: () => void;
}

export function LinkExistingModal({
  open,
  anchorNode,
  allNodes,
  typeMap,
  onSave,
  onClose,
}: LinkExistingModalProps) {
  const {
    t,
    getNodeDisplayName,
    getNodeSearchAliases,
    getNodeDescription,
    getTypeShortLabel,
    getLinkLabel,
    getLinkShortLabel,
  } = useI18n();

  const [query, setQuery] = useState('');
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [direction, setDirection] = useState<'outgoing' | 'incoming'>('outgoing');
  const [linkType, setLinkType] = useState<LinkType>('transition');
  const [label, setLabel] = useState('');
  const [condition, setCondition] = useState('');
  const [modality, setModality] = useState<Modality>('both');
  const [isAGame, setIsAGame] = useState(false);

  const candidates = useMemo(() => {
    if (!anchorNode) return [];
    const others = allNodes.filter((n) => n.id !== anchorNode.id && !n.hidden);
    return searchNodes(others, query, 25, {
      getName: getNodeDisplayName,
      getAliases: getNodeSearchAliases,
      getDescription: getNodeDescription,
    });
  }, [allNodes, anchorNode, query, getNodeDisplayName, getNodeSearchAliases, getNodeDescription]);

  const selectedTarget = useMemo(
    () => allNodes.find((n) => n.id === selectedTargetId) ?? null,
    [allNodes, selectedTargetId],
  );

  if (!open || !anchorNode) return null;

  const anchorName = getNodeDisplayName(anchorNode);
  const selectedName = selectedTarget ? getNodeDisplayName(selectedTarget) : '';

  const handleSubmit = () => {
    if (!selectedTarget) return;
    const source = direction === 'outgoing' ? anchorNode.id : selectedTarget.id;
    const target = direction === 'outgoing' ? selectedTarget.id : anchorNode.id;
    const now = Date.now();
    onSave({
      id: `user-edge-${now}-${Math.random().toString(36).slice(2, 7)}`,
      source,
      target,
      type: linkType,
      label: label.trim() || getLinkShortLabel(linkType),
      condition: condition.trim() || undefined,
      modality,
      isAGame,
      isDefault: false,
      hidden: false,
      createdAt: now,
      updatedAt: now,
    });
    setQuery('');
    setSelectedTargetId(null);
    setLabel('');
    setCondition('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#131820] border-t sm:border border-[#273142] rounded-t-2xl sm:rounded-2xl overflow-hidden safe-bottom">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#222A36]">
          <div className="flex items-center gap-2">
            <Link2 className="w-4 h-4 text-[#D4AF37]" />
            <h2 className="text-sm font-semibold text-[#EDEBE6]">{t.linkModal.title}</h2>
          </div>
          <button onClick={onClose} className="p-1 text-[#8B95A5] hover:text-[#EDEBE6]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto tactical-scroll p-4 space-y-4">
          {/* Direction toggle */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setDirection('outgoing')}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition ${
                direction === 'outgoing'
                  ? 'bg-[#1D2636] border-[#3B82F6] text-[#EDEBE6]'
                  : 'bg-[#0E1218] border-[#222A36] text-[#8B95A5]'
              }`}
            >
              {t.linkModal.fromToTarget(anchorName.slice(0, 16))}
            </button>
            <button
              onClick={() => setDirection('incoming')}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition ${
                direction === 'incoming'
                  ? 'bg-[#1D2636] border-[#3B82F6] text-[#EDEBE6]'
                  : 'bg-[#0E1218] border-[#222A36] text-[#8B95A5]'
              }`}
            >
              {t.linkModal.sourceToAnchor(anchorName.slice(0, 16))}
            </button>
          </div>

          {/* Search & pick target */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1.5">
              {direction === 'outgoing' ? t.linkModal.selectTarget : t.linkModal.selectSource}
            </label>
            <div className="flex items-center gap-2 bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2">
              <Search className="w-3.5 h-3.5 text-[#8B95A5]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.linkModal.searchPlaceholder}
                className="w-full bg-transparent text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
              />
            </div>

            {selectedTarget && (
              <div className="mt-2 px-3 py-2 rounded-xl bg-[#192334] border border-[#3B82F6]/60 flex items-center justify-between text-xs">
                <span className="text-[#EDEBE6] font-medium flex items-center gap-1.5">
                  {direction === 'outgoing' ? anchorName : selectedName}
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {direction === 'outgoing' ? selectedName : anchorName}
                </span>
                <button
                  onClick={() => setSelectedTargetId(null)}
                  className="text-[#8B95A5] hover:text-[#EDEBE6]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="mt-2 max-h-40 overflow-y-auto tactical-scroll space-y-1 border border-[#1E2532] rounded-xl p-1.5 bg-[#0C0F14]/70">
              {candidates.map((n) => {
                const cfg = typeMap.get(n.type);
                const active = n.id === selectedTargetId;
                return (
                  <button
                    key={n.id}
                    onClick={() => setSelectedTargetId(n.id)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between ${
                      active ? 'bg-[#213049] text-[#EDEBE6]' : 'hover:bg-[#171E29] text-[#C5CCD6]'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: cfg?.color ?? '#94A3B8' }}
                      />
                      <span className="truncate">{getNodeDisplayName(n)}</span>
                    </span>
                    <span className="text-[10px] text-[#7D8798] shrink-0 ml-2">
                      {getTypeShortLabel(cfg, n.type)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Link Type */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1.5">
              {t.linkModal.linkCategory}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(LINK_TYPE_META) as LinkType[]).map((lt) => {
                const meta = LINK_TYPE_META[lt];
                const active = linkType === lt;
                return (
                  <button
                    key={lt}
                    onClick={() => setLinkType(lt)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs border flex items-center gap-1.5 ${
                      active
                        ? 'bg-[#1D2532] text-[#EDEBE6]'
                        : 'bg-[#0E1218] border-[#222A36] text-[#8B95A5]'
                    }`}
                    style={active ? { borderColor: meta.color } : undefined}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: meta.color }} />
                    {getLinkLabel(lt)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Label & Trigger Condition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
                {t.linkModal.actionLabel}
              </label>
              <input
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder={t.linkModal.actionPlaceholder}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none focus:border-[#3B82F6] select-text"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
                {t.linkModal.triggerLabel}
              </label>
              <input
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                placeholder={t.linkModal.triggerPlaceholder}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none focus:border-[#3B82F6] select-text"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {(['both', 'gi', 'nogi'] as Modality[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setModality(m)}
                  className={`px-2.5 py-1 rounded-lg text-xs uppercase border ${
                    modality === m
                      ? 'bg-[#1D2636] border-[#3B82F6] text-[#EDEBE6]'
                      : 'bg-[#0E1218] border-[#222A36] text-[#8B95A5]'
                  }`}
                >
                  {m === 'both' ? t.app.all : m === 'nogi' ? t.app.nogi : t.app.gi}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-xs text-[#D4AF37] cursor-pointer">
              <input
                type="checkbox"
                checked={isAGame}
                onChange={(e) => setIsAGame(e.target.checked)}
                className="accent-[#D4AF37]"
              />
              {t.linkModal.markAGame}
            </label>
          </div>
        </div>

        <div className="px-4 py-3 border-t border-[#222A36] flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#1A212C] text-[#AEB7C4]"
          >
            {t.linkModal.cancel}
          </button>
          <button
            disabled={!selectedTarget}
            onClick={handleSubmit}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#D4AF37] text-[#0C0F14] disabled:opacity-40"
          >
            {t.linkModal.createLink}
          </button>
        </div>
      </div>
    </div>
  );
}
