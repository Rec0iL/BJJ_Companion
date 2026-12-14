import { useMemo } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookmarkPlus,
  Box,
  FileText,
  Star,
} from 'lucide-react';
import { LINK_TYPE_META, PROFICIENCY_META } from '../constants/taxonomy';
import { useI18n } from '../i18n/I18nContext';
import {
  BjjEdge,
  BjjNode,
  LinkType,
  NodeTypeConfig,
  PathResult,
} from '../types/graph';

interface FocusView2DProps {
  nodes: BjjNode[];
  edges: BjjEdge[];
  typeMap: Map<string, NodeTypeConfig>;
  selectedNodeId: string | null;
  highlightedPath: PathResult | null;
  activeSequenceName: string | null;
  onSelectNode: (nodeId: string) => void;
  onOpenDetails: (nodeId: string) => void;
  onSwitchTo3D: () => void;
  onSaveChain?: (path: PathResult) => void;
}

const LINK_GROUP_ORDER: LinkType[] = ['transition', 'chain', 'counter', 'setup', 'escape'];

export function FocusView2D({
  nodes,
  edges,
  typeMap,
  selectedNodeId,
  highlightedPath,
  activeSequenceName,
  onSelectNode,
  onOpenDetails,
  onSwitchTo3D,
  onSaveChain,
}: FocusView2DProps) {
  const {
    t,
    getNodeDisplayName,
    getNodeCues,
    getEdgeLabel,
    getEdgeCondition,
    getTypeShortLabel,
    getLinkLabel,
    getProficiencyLabel,
    getPerspectiveMeta,
  } = useI18n();

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const edgeMap = useMemo(() => new Map(edges.map((e) => [e.id, e])), [edges]);

  const effectiveNode = useMemo(() => {
    if (selectedNodeId && nodeMap.has(selectedNodeId)) {
      return nodeMap.get(selectedNodeId)!;
    }
    return nodeMap.get('pos-standing') ?? nodes[0] ?? null;
  }, [selectedNodeId, nodeMap, nodes]);

  const { incoming, groupedOutgoing } = useMemo(() => {
    if (!effectiveNode) {
      return { incoming: [] as BjjEdge[], groupedOutgoing: [] as { type: LinkType; list: BjjEdge[] }[] };
    }
    const inc = edges.filter((e) => e.target === effectiveNode.id && nodeMap.has(e.source));
    const out = edges.filter((e) => e.source === effectiveNode.id && nodeMap.has(e.target));

    const groups: { type: LinkType; list: BjjEdge[] }[] = [];
    for (const lt of LINK_GROUP_ORDER) {
      const list = out.filter((e) => e.type === lt);
      if (list.length > 0) groups.push({ type: lt, list });
    }
    return { incoming: inc, groupedOutgoing: groups };
  }, [effectiveNode, edges, nodeMap]);

  // Mode A: Active Route or Saved Sequence Step-by-Step 2D Chain
  if (highlightedPath && highlightedPath.nodeIds.length > 0) {
    return (
      <div className="w-full h-full bg-[#0C0F14] overflow-y-auto tactical-scroll pt-28 pb-28 px-4">
        <div className="max-w-xl mx-auto space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#222A36]">
            <div>
              <h2 className="text-sm font-bold text-[#F5C451]">
                {activeSequenceName
                  ? t.sequences.playingBanner(activeSequenceName)
                  : t.focus2D.activeChainTitle(highlightedPath.nodeIds.length)}
              </h2>
            </div>
            <div className="flex items-center gap-1.5">
              {onSaveChain && !activeSequenceName && (
                <button
                  onClick={() => onSaveChain(highlightedPath)}
                  className="px-2.5 py-1.5 rounded-xl bg-[#2B2514] border border-[#D4AF37]/70 text-[11px] font-semibold text-[#F5C451] flex items-center gap-1"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  {t.focus2D.saveChain}
                </button>
              )}
              <button
                onClick={onSwitchTo3D}
                className="px-2.5 py-1.5 rounded-xl bg-[#1A2230] border border-[#2C384C] text-[11px] font-semibold text-[#EDEBE6] flex items-center gap-1"
              >
                <Box className="w-3.5 h-3.5 text-[#3B82F6]" />
                {t.focus2D.backTo3D}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            {highlightedPath.nodeIds.map((nid, idx) => {
              const node = nodeMap.get(nid);
              if (!node) return null;
              const cfg = typeMap.get(node.type);
              const prof = PROFICIENCY_META[node.proficiency];
              const cues = getNodeCues(node).slice(0, 2);
              const nextEdge =
                idx < highlightedPath.edgeIds.length
                  ? edgeMap.get(highlightedPath.edgeIds[idx])
                  : edges.find(
                      (e) =>
                        e.source === nid &&
                        e.target === highlightedPath.nodeIds[idx + 1],
                    );

              return (
                <div key={`${nid}-${idx}`} className="flex flex-col items-center">
                  <div
                    className="w-full p-3.5 rounded-2xl bg-[#131820] border border-[#283345] shadow-md"
                    style={{ borderLeft: `4px solid ${cfg?.color ?? '#D4AF37'}` }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="w-5 h-5 rounded-md bg-[#2B2514] text-[#F5C451] text-[11px] font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#1C2330] text-[#9AA5B4]">
                            {getTypeShortLabel(cfg, node.type)}
                          </span>
                          <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#1C2330] text-[#9AA5B4]">
                            {getPerspectiveMeta(node.perspective).badge}
                          </span>
                          {node.proficiency !== 'unseen' && (
                            <span
                              className="text-[10px] px-1.5 py-0.5 rounded"
                              style={{ color: prof.color, backgroundColor: prof.bg }}
                            >
                              {getProficiencyLabel(node.proficiency)}
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-bold text-[#EDEBE6]">
                          {getNodeDisplayName(node)}
                        </h3>
                      </div>

                      <button
                        onClick={() => onOpenDetails(node.id)}
                        className="shrink-0 px-2.5 py-1 rounded-lg bg-[#1B2330] border border-[#2B374B] text-[11px] text-[#AEB7C4] hover:text-[#EDEBE6] flex items-center gap-1"
                      >
                        <FileText className="w-3 h-3" />
                        {t.focus2D.openDetails}
                      </button>
                    </div>

                    {cues.length > 0 && (
                      <ul className="mt-2 space-y-1 border-t border-[#1E2634] pt-2">
                        {cues.map((c, ci) => (
                          <li key={ci} className="text-[11px] text-[#AEB7C4] flex items-start gap-1.5">
                            <span className="text-[#4EA874]">▪</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {idx < highlightedPath.nodeIds.length - 1 && (
                    <div className="flex flex-col items-center py-1.5">
                      <div className="w-0.5 h-3 bg-[#D4AF37]/60" />
                      <div className="px-2.5 py-0.5 rounded-full bg-[#1C1A12] border border-[#D4AF37]/50 text-[10px] text-[#F5C451] flex items-center gap-1">
                        <ArrowDown className="w-3 h-3" />
                        <span>
                          {nextEdge ? getEdgeLabel(nextEdge) : '→'}
                          {nextEdge && getEdgeCondition(nextEdge)
                            ? ` · ${getEdgeCondition(nextEdge)}`
                            : ''}
                        </span>
                      </div>
                      <div className="w-0.5 h-3 bg-[#D4AF37]/60" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Mode B: Single-Node Mat-Side 2D Focus Tree
  if (!effectiveNode) {
    return (
      <div className="w-full h-full bg-[#0C0F14] flex items-center justify-center p-6 text-center text-xs text-[#8B95A5]">
        {t.focus2D.pickNodeHint}
      </div>
    );
  }

  const heroCfg = typeMap.get(effectiveNode.type);
  const heroProf = PROFICIENCY_META[effectiveNode.proficiency];
  const heroCues = getNodeCues(effectiveNode).slice(0, 3);

  return (
    <div className="w-full h-full bg-[#0C0F14] overflow-y-auto tactical-scroll pt-28 pb-28 px-4">
      <div className="max-w-xl mx-auto space-y-3">
        {/* Header Bar */}
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8B95A5]">
            {t.focus2D.title}
          </span>
          <button
            onClick={onSwitchTo3D}
            className="px-2.5 py-1 rounded-xl bg-[#1A2230] border border-[#2C384C] text-[11px] font-semibold text-[#EDEBE6] flex items-center gap-1"
          >
            <Box className="w-3.5 h-3.5 text-[#3B82F6]" />
            {t.focus2D.backTo3D}
          </button>
        </div>

        {/* Zone 1: Incoming Entries */}
        <div className="p-3 rounded-2xl bg-[#10151D] border border-[#1E2634]">
          <div className="text-[10px] uppercase tracking-wider text-[#8B95A5] mb-2">
            {t.focus2D.incomingHeader(incoming.length)}
          </div>
          {incoming.length === 0 ? (
            <p className="text-xs text-[#64748B] italic">{t.focus2D.noIncoming}</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {incoming.map((edge) => {
                const src = nodeMap.get(edge.source)!;
                const sCfg = typeMap.get(src.type);
                return (
                  <button
                    key={edge.id}
                    onClick={() => onSelectNode(src.id)}
                    className="px-2.5 py-1.5 rounded-xl bg-[#161D28] hover:bg-[#1E2736] border border-[#263143] text-xs text-[#D5DAE2] flex items-center gap-1.5 active:scale-95 transition"
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: sCfg?.color ?? '#94A3B8' }}
                    />
                    <span>{getNodeDisplayName(src)}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex justify-center">
          <ArrowDown className="w-4 h-4 text-[#4B5563]" />
        </div>

        {/* Zone 2: Center Focused Node Hero */}
        <div
          className="p-4 rounded-2xl bg-[#151C27] border-2 shadow-xl"
          style={{ borderColor: heroCfg?.color ?? '#3B82F6' }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#0C0F14] text-[#EDEBE6]"
                  style={{ borderLeft: `3px solid ${heroCfg?.color ?? '#94A3B8'}` }}
                >
                  {getTypeShortLabel(heroCfg, effectiveNode.type)}
                </span>
                <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#0C0F14] text-[#9AA5B4]">
                  {getPerspectiveMeta(effectiveNode.perspective).badge}
                </span>
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded inline-flex items-center gap-1"
                  style={{ color: heroProf.color, backgroundColor: heroProf.bg }}
                >
                  {effectiveNode.proficiency === 'a-game' && (
                    <Star className="w-2.5 h-2.5 fill-current" />
                  )}
                  {getProficiencyLabel(effectiveNode.proficiency)}
                </span>
              </div>
              <h2 className="text-lg font-bold text-[#EDEBE6]">
                {getNodeDisplayName(effectiveNode)}
              </h2>
            </div>

            <button
              onClick={() => onOpenDetails(effectiveNode.id)}
              className="shrink-0 px-3 py-1.5 rounded-xl bg-[#D4AF37] text-[#0C0F14] text-xs font-bold flex items-center gap-1 active:scale-95 transition"
            >
              <FileText className="w-3.5 h-3.5" />
              {t.focus2D.openDetails}
            </button>
          </div>

          {heroCues.length > 0 && (
            <ul className="mt-3 pt-2.5 border-t border-[#242F42] space-y-1">
              {heroCues.map((c, idx) => (
                <li key={idx} className="text-xs text-[#C6CDD7] flex items-start gap-1.5">
                  <span className="text-[#4EA874]">▪</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex justify-center">
          <ArrowDown className="w-4 h-4 text-[#D4AF37]" />
        </div>

        {/* Zone 3: Outgoing Transitions Grouped by Link Type */}
        <div className="space-y-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8B95A5]">
            {t.focus2D.outgoingHeader(
              groupedOutgoing.reduce((acc, g) => acc + g.list.length, 0),
            )}
          </div>

          {groupedOutgoing.length === 0 ? (
            <div className="p-4 rounded-2xl bg-[#10151D] border border-[#1E2634] text-xs text-[#64748B] italic text-center">
              {t.focus2D.noOutgoing}
            </div>
          ) : (
            groupedOutgoing.map(({ type, list }) => {
              const lMeta = LINK_TYPE_META[type];
              return (
                <div key={type} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-1 rounded-full"
                      style={{ backgroundColor: lMeta.color }}
                    />
                    <span
                      className="text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: lMeta.color }}
                    >
                      {getLinkLabel(type)}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {list.map((edge) => {
                      const target = nodeMap.get(edge.target)!;
                      const tCfg = typeMap.get(target.type);
                      const cond = getEdgeCondition(edge);
                      return (
                        <button
                          key={edge.id}
                          onClick={() => onSelectNode(target.id)}
                          className="text-left p-3 rounded-xl bg-[#131820] hover:bg-[#1A222F] border border-[#242E3F] active:scale-[0.98] transition flex items-start justify-between gap-2"
                          style={{ borderLeft: `3px solid ${tCfg?.color ?? '#94A3B8'}` }}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#EDEBE6] flex items-center gap-1.5">
                              <span className="truncate">{getNodeDisplayName(target)}</span>
                              {target.proficiency === 'a-game' && (
                                <Star className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37] shrink-0" />
                              )}
                            </div>
                            <div className="text-[11px] mt-0.5" style={{ color: lMeta.color }}>
                              {getEdgeLabel(edge)}
                            </div>
                            {cond && (
                              <div className="text-[10px] text-[#7E8899] mt-0.5 line-clamp-2">
                                {cond}
                              </div>
                            )}
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#5D697C] shrink-0 mt-0.5" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
