import { useEffect, useState } from 'react';
import { ArrowRight, Compass, Dices, Eye, RefreshCw, Star, X } from 'lucide-react';
import { LINK_TYPE_META, PROFICIENCY_META } from '../constants/taxonomy';
import { useI18n } from '../i18n/I18nContext';
import { BjjEdge, BjjNode, NodeTypeConfig, Proficiency } from '../types/graph';
import { DrillPrompt, generateDrillPrompt } from '../utils/graphAlgorithms';

interface DrillModalProps {
  open: boolean;
  nodes: BjjNode[];
  edges: BjjEdge[];
  typeMap: Map<string, NodeTypeConfig>;
  onJumpTo3D: (nodeId: string) => void;
  onUpdateNode: (node: BjjNode) => void;
  onClose: () => void;
}

export function DrillModal({
  open,
  nodes,
  edges,
  typeMap,
  onJumpTo3D,
  onUpdateNode,
  onClose,
}: DrillModalProps) {
  const {
    t,
    getNodeDisplayName,
    getNodeCues,
    getEdgeLabel,
    getEdgeCondition,
    getLinkShortLabel,
    getProficiencyLabel,
  } = useI18n();

  const [aGameOnly, setAGameOnly] = useState(false);
  const [statesOnly, setStatesOnly] = useState(true);
  const [prompt, setPrompt] = useState<DrillPrompt | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [streak, setStreak] = useState(0);

  const rollNext = (opts?: { aGame?: boolean; states?: boolean }) => {
    const next = generateDrillPrompt(nodes, edges, {
      aGameOnly: opts?.aGame ?? aGameOnly,
      statesOnly: opts?.states ?? statesOnly,
      excludeNodeId: prompt?.promptNode.id,
    });
    setPrompt(next);
    setRevealed(false);
  };

  useEffect(() => {
    if (open) {
      rollNext();
    }
  }, [open]);

  if (!open) return null;

  const currentNode = prompt
    ? nodes.find((n) => n.id === prompt.promptNode.id) ?? prompt.promptNode
    : null;
  const cfg = currentNode ? typeMap.get(currentNode.type) : undefined;
  const currentName = currentNode ? getNodeDisplayName(currentNode) : '';

  const localizedReaction =
    prompt?.challengeType === 'reaction' && prompt.targetEdges[0]
      ? getEdgeCondition(prompt.targetEdges[0].edge) ?? prompt.reactionCondition
      : prompt?.reactionCondition;

  const scenarioText =
    prompt && currentNode
      ? prompt.challengeType === 'reaction' && localizedReaction
        ? t.drill.scenarioReaction(currentName, localizedReaction)
        : t.drill.scenarioAllOptions(currentName, Math.min(3, prompt.targetEdges.length))
      : '';

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-lg max-h-[88vh] flex flex-col bg-[#131820] border-t sm:border border-[#2A3446] rounded-t-2xl sm:rounded-2xl overflow-hidden safe-bottom">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#222A36]">
          <div className="flex items-center gap-2">
            <Dices className="w-4 h-4 text-[#D4AF37]" />
            <h2 className="text-sm font-semibold text-[#EDEBE6]">{t.drill.title}</h2>
            {streak > 0 && (
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#2B2514] text-[#D4AF37] font-semibold">
                {t.drill.drilledBadge(streak)}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-1 text-[#8B95A5] hover:text-[#EDEBE6]">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drill Mode Toggles */}
        <div className="px-4 py-2.5 bg-[#0E1218] border-b border-[#222A36] flex items-center gap-2">
          <button
            onClick={() => {
              const v = !statesOnly;
              setStatesOnly(v);
              rollNext({ states: v });
            }}
            className={`px-2.5 py-1 rounded-lg text-xs border ${
              statesOnly
                ? 'bg-[#1D2636] border-[#3B82F6] text-[#EDEBE6]'
                : 'bg-[#131820] border-[#222A36] text-[#8B95A5]'
            }`}
          >
            {t.drill.positionsAndGuards}
          </button>
          <button
            onClick={() => {
              const v = !aGameOnly;
              setAGameOnly(v);
              rollNext({ aGame: v });
            }}
            className={`px-2.5 py-1 rounded-lg text-xs border flex items-center gap-1 ${
              aGameOnly
                ? 'bg-[#2B2514] border-[#D4AF37] text-[#D4AF37]'
                : 'bg-[#131820] border-[#222A36] text-[#8B95A5]'
            }`}
          >
            <Star className="w-3 h-3 fill-current" /> {t.drill.myAGame}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto tactical-scroll p-4 space-y-4">
          {!prompt || !currentNode ? (
            <div className="text-center py-10 text-xs text-[#8B95A5]">
              {t.drill.notEnoughNodes}
            </div>
          ) : (
            <>
              {/* Prompt Card */}
              <div className="p-4 rounded-2xl bg-[#0C0F14] border border-[#293345] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#1A212C] text-[#EDEBE6]"
                    style={{ borderLeft: `3px solid ${cfg?.color ?? '#94A3B8'}` }}
                  >
                    {prompt.challengeType === 'reaction'
                      ? t.drill.reactionBadge
                      : t.drill.recallBadge}
                  </span>
                  <button
                    onClick={() => {
                      onJumpTo3D(currentNode.id);
                      onClose();
                    }}
                    className="text-[11px] text-[#60A5FA] flex items-center gap-1"
                  >
                    <Compass className="w-3.5 h-3.5" /> {t.drill.viewIn3D}
                  </button>
                </div>

                <h3 className="text-lg font-bold text-[#EDEBE6]">{currentName}</h3>

                {localizedReaction && (
                  <div className="px-3 py-2 rounded-xl bg-[#24171A] border border-[#E05A5A]/40 text-xs text-[#F3B0B0]">
                    {t.drill.opponentReaction}{' '}
                    <span className="font-semibold text-white">{localizedReaction}</span>
                  </div>
                )}

                <p className="text-xs text-[#AEB7C4] leading-relaxed">{scenarioText}</p>
              </div>

              {!revealed ? (
                <button
                  onClick={() => {
                    setRevealed(true);
                    setStreak((s) => s + 1);
                  }}
                  className="w-full py-3 rounded-xl bg-[#D4AF37] text-[#0C0F14] font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition"
                >
                  <Eye className="w-4 h-4" />
                  {t.drill.revealBtn}
                </button>
              ) : (
                <div className="space-y-3">
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-semibold mb-2">
                      {t.drill.targetTransitions(prompt.targetEdges.length)}
                    </h4>
                    <div className="space-y-1.5">
                      {prompt.targetEdges.map(({ edge, targetNode }) => {
                        const tCfg = typeMap.get(targetNode.type);
                        const lMeta = LINK_TYPE_META[edge.type];
                        return (
                          <button
                            key={edge.id}
                            onClick={() => {
                              onJumpTo3D(targetNode.id);
                              onClose();
                            }}
                            className="w-full text-left p-2.5 rounded-xl bg-[#0E131A] border border-[#243043] hover:border-[#3B82F6] flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className="w-2 h-2 rounded-full shrink-0"
                                  style={{ backgroundColor: tCfg?.color ?? '#94A3B8' }}
                                />
                                <span className="text-xs font-semibold text-[#EDEBE6] truncate">
                                  {getNodeDisplayName(targetNode)}
                                </span>
                              </div>
                              {getEdgeCondition(edge) && (
                                <p className="text-[11px] text-[#7E8899] mt-0.5 pl-3.5">
                                  {getEdgeLabel(edge)}: {getEdgeCondition(edge)}
                                </p>
                              )}
                            </div>
                            <span
                              className="text-[10px] shrink-0 flex items-center gap-0.5"
                              style={{ color: lMeta.color }}
                            >
                              {getLinkShortLabel(edge.type)}
                              <ArrowRight className="w-3 h-3" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {getNodeCues(currentNode).length > 0 && (
                    <div className="p-3 rounded-xl bg-[#0D1117] border border-[#222A36]">
                      <h4 className="text-[11px] uppercase tracking-wider text-[#4EA874] mb-1">
                        {t.drill.positionCues}
                      </h4>
                      <ul className="space-y-1">
                        {getNodeCues(currentNode).map((c, i) => (
                          <li key={i} className="text-xs text-[#C6CDD7]">
                            ▪ {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Quick Mastery Update */}
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#8B95A5] mb-1.5">
                      {t.drill.updateMastery(currentName)}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(Object.keys(PROFICIENCY_META) as Proficiency[]).map((prof) => {
                        const meta = PROFICIENCY_META[prof];
                        const active = currentNode.proficiency === prof;
                        return (
                          <button
                            key={prof}
                            onClick={() => onUpdateNode({ ...currentNode, proficiency: prof })}
                            className="px-2.5 py-1 rounded-lg text-[11px] border"
                            style={{
                              color: active ? meta.color : '#8B95A5',
                              borderColor: active ? meta.color : '#222A36',
                              backgroundColor: active ? meta.bg : '#0C0F14',
                            }}
                          >
                            {getProficiencyLabel(prof)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="px-4 py-3 border-t border-[#222A36] flex justify-end">
          <button
            onClick={() => rollNext()}
            className="px-4 py-2 rounded-xl bg-[#1D2636] hover:bg-[#27344A] text-xs font-semibold text-[#EDEBE6] flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#D4AF37]" />
            {t.drill.nextRandomDrill}
          </button>
        </div>
      </div>
    </div>
  );
}
