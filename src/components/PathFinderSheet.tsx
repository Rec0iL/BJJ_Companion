import { useMemo, useState } from 'react';
import { ArrowRight, BookmarkPlus, ChevronLeft, ChevronRight, Compass, Route, Search, X } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { BjjEdge, BjjNode, NodeTypeConfig, PathResult } from '../types/graph';
import { findDirectedPaths, searchNodes } from '../utils/graphAlgorithms';

interface PathFinderSheetProps {
  open: boolean;
  nodes: BjjNode[];
  edges: BjjEdge[];
  typeMap: Map<string, NodeTypeConfig>;
  activePath: PathResult | null;
  onHighlightPath: (path: PathResult | null) => void;
  onSavePathAsFlow: (path: PathResult) => void;
  onFocusNode: (nodeId: string) => void;
  onClose: () => void;
}

export function PathFinderSheet({
  open,
  nodes,
  edges,
  typeMap,
  activePath,
  onHighlightPath,
  onSavePathAsFlow,
  onFocusNode,
  onClose,
}: PathFinderSheetProps) {
  const {
    t,
    getNodeDisplayName,
    getNodeSearchAliases,
    getNodeDescription,
    getEdgeLabel,
    getTypeShortLabel,
  } = useI18n();

  const [startId, setStartId] = useState<string>('pos-side-control-bottom');
  const [goalId, setGoalId] = useState<string>('pos-back-offense');
  const [picking, setPicking] = useState<'start' | 'goal' | null>(null);
  const [query, setQuery] = useState('');
  const [selectedRouteIdx, setSelectedRouteIdx] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const edgeMap = useMemo(() => new Map(edges.map((e) => [e.id, e])), [edges]);

  const routes = useMemo(() => {
    if (!startId || !goalId || !nodeMap.has(startId) || !nodeMap.has(goalId)) return [];
    return findDirectedPaths(edges, startId, goalId, 3);
  }, [edges, startId, goalId, nodeMap]);

  const pickerResults = useMemo(
    () =>
      searchNodes(nodes, query, 25, {
        getName: getNodeDisplayName,
        getAliases: getNodeSearchAliases,
        getDescription: getNodeDescription,
      }),
    [nodes, query, getNodeDisplayName, getNodeSearchAliases, getNodeDescription],
  );

  if (!open) return null;

  const presets = [
    { label: t.pathFinder.presets.sideToBack, start: 'pos-side-control-bottom', goal: 'pos-back-offense' },
    { label: t.pathFinder.presets.mountToHeelHook, start: 'pos-mount-bottom', goal: 'sub-inside-heel-hook' },
    { label: t.pathFinder.presets.standingToRnc, start: 'pos-standing', goal: 'sub-rnc' },
    { label: t.pathFinder.presets.dlrToMount, start: 'grd-dlr', goal: 'pos-mount-top' },
  ];

  const startNode = nodeMap.get(startId);
  const goalNode = nodeMap.get(goalId);
  const currentRoute = routes[selectedRouteIdx] ?? routes[0] ?? null;

  const applyRoute = (route: PathResult | null, idx = 0) => {
    setSelectedRouteIdx(idx);
    setStepIndex(0);
    onHighlightPath(route);
  };

  const handleStep = (nextIdx: number) => {
    if (!currentRoute) return;
    const clamped = Math.max(0, Math.min(currentRoute.nodeIds.length - 1, nextIdx));
    setStepIndex(clamped);
    onHighlightPath(currentRoute);
    onFocusNode(currentRoute.nodeIds[clamped]);
  };

  return (
    <div className="fixed left-0 right-0 bottom-0 z-40 bg-[#131820]/96 backdrop-blur-xl border-t border-[#2A3446] rounded-t-2xl shadow-2xl max-h-[62vh] flex flex-col safe-bottom">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#222A36]">
        <div className="flex items-center gap-2">
          <Route className="w-4 h-4 text-[#F5C451]" />
          <h2 className="text-sm font-semibold text-[#EDEBE6]">{t.pathFinder.title}</h2>
        </div>
        <div className="flex items-center gap-2">
          {activePath && (
            <button
              onClick={() => onHighlightPath(null)}
              className="text-[11px] px-2 py-1 rounded-lg bg-[#1E2634] text-[#9AA5B4]"
            >
              {t.pathFinder.clearRoute}
            </button>
          )}
          <button onClick={onClose} className="p-1 text-[#8B95A5] hover:text-[#EDEBE6]">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto tactical-scroll p-4 space-y-3">
        {/* Preset Shortcuts */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {presets.map((p) => {
            if (!nodeMap.has(p.start) || !nodeMap.has(p.goal)) return null;
            return (
              <button
                key={p.label}
                onClick={() => {
                  setStartId(p.start);
                  setGoalId(p.goal);
                  const found = findDirectedPaths(edges, p.start, p.goal, 3);
                  applyRoute(found[0] ?? null, 0);
                }}
                className="shrink-0 px-2.5 py-1 rounded-full text-[11px] bg-[#1A212C] border border-[#2A3446] text-[#B8C1CE] hover:border-[#F5C451]"
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Start & Goal selectors */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => {
              setPicking('start');
              setQuery('');
            }}
            className="text-left p-2.5 rounded-xl bg-[#0C0F14] border border-[#273142] hover:border-[#3B82F6]"
          >
            <span className="block text-[10px] uppercase tracking-wider text-[#8B95A5]">
              {t.pathFinder.start}
            </span>
            <span className="block text-xs font-semibold text-[#EDEBE6] truncate mt-0.5">
              {startNode ? getNodeDisplayName(startNode) : t.pathFinder.pickStart}
            </span>
          </button>
          <button
            onClick={() => {
              setPicking('goal');
              setQuery('');
            }}
            className="text-left p-2.5 rounded-xl bg-[#0C0F14] border border-[#273142] hover:border-[#F5C451]"
          >
            <span className="block text-[10px] uppercase tracking-wider text-[#8B95A5]">
              {t.pathFinder.goal}
            </span>
            <span className="block text-xs font-semibold text-[#F5C451] truncate mt-0.5">
              {goalNode ? getNodeDisplayName(goalNode) : t.pathFinder.pickGoal}
            </span>
          </button>
        </div>

        {/* Inline Picker */}
        {picking && (
          <div className="p-2.5 rounded-xl bg-[#0B0E13] border border-[#3B82F6]/50 space-y-2">
            <div className="flex items-center gap-2 bg-[#131820] border border-[#273142] rounded-lg px-2.5 py-1.5">
              <Search className="w-3.5 h-3.5 text-[#8B95A5]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={picking === 'start' ? t.pathFinder.searchStart : t.pathFinder.searchGoal}
                className="w-full bg-transparent text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
              />
              <button onClick={() => setPicking(null)} className="text-[#8B95A5]">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="max-h-36 overflow-y-auto tactical-scroll space-y-1">
              {pickerResults.map((n) => {
                const cfg = typeMap.get(n.type);
                return (
                  <button
                    key={n.id}
                    onClick={() => {
                      const nextStart = picking === 'start' ? n.id : startId;
                      const nextGoal = picking === 'goal' ? n.id : goalId;
                      if (picking === 'start') setStartId(n.id);
                      else setGoalId(n.id);
                      setPicking(null);
                      const found = findDirectedPaths(edges, nextStart, nextGoal, 3);
                      applyRoute(found[0] ?? null, 0);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#192230] text-xs text-[#EDEBE6] flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: cfg?.color ?? '#94A3B8' }}
                      />
                      <span className="truncate">{getNodeDisplayName(n)}</span>
                    </span>
                    <span className="text-[10px] text-[#7E8899]">
                      {getTypeShortLabel(cfg, n.type)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Route Results */}
        {routes.length === 0 ? (
          <div className="p-4 rounded-xl bg-[#0D1117] border border-[#222A36] text-center text-xs text-[#8B95A5]">
            {t.pathFinder.noPath}
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {routes.map((r, idx) => (
                  <button
                    key={idx}
                    onClick={() => applyRoute(r, idx)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
                      selectedRouteIdx === idx
                        ? 'bg-[#2B2514] border-[#F5C451] text-[#F5C451]'
                        : 'bg-[#0E1218] border-[#222A36] text-[#8B95A5]'
                    }`}
                  >
                    {t.pathFinder.routeTab(idx + 1, r.edgeIds.length)}
                  </button>
                ))}
              </div>
              {currentRoute && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSavePathAsFlow(currentRoute)}
                    className="text-[11px] font-semibold text-[#38B2AC] flex items-center gap-1"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5" /> {t.sequences.saveFromRoute}
                  </button>
                  <button
                    onClick={() => onHighlightPath(currentRoute)}
                    className="text-[11px] font-semibold text-[#F5C451] flex items-center gap-1"
                  >
                    <Compass className="w-3.5 h-3.5" /> {t.pathFinder.lightUp3D}
                  </button>
                </div>
              )}
            </div>

            {currentRoute && (
              <>
                <div className="flex flex-wrap items-center gap-1.5 p-3 rounded-xl bg-[#0D1117] border border-[#2A3342]">
                  {currentRoute.nodeIds.map((nid, idx) => {
                    const n = nodeMap.get(nid);
                    const edge = idx > 0 ? edgeMap.get(currentRoute.edgeIds[idx - 1]) : null;
                    const isActiveStep = idx === stepIndex;
                    return (
                      <div key={nid} className="flex items-center gap-1.5">
                        {edge && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] text-[#8B95A5]">
                            <ArrowRight className="w-3 h-3 text-[#F5C451]" />
                          </span>
                        )}
                        <button
                          onClick={() => handleStep(idx)}
                          className={`px-2 py-1 rounded-lg text-xs border transition ${
                            isActiveStep
                              ? 'bg-[#2C2512] border-[#F5C451] text-[#F5C451] font-semibold'
                              : 'bg-[#151B25] border-[#253042] text-[#D5DAE2]'
                          }`}
                        >
                          {n ? getNodeDisplayName(n) : nid}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Step-by-step camera walkthrough */}
                <div className="flex items-center justify-between bg-[#0E1218] border border-[#222A36] rounded-xl px-3 py-2">
                  <button
                    disabled={stepIndex === 0}
                    onClick={() => handleStep(stepIndex - 1)}
                    className="px-2.5 py-1 rounded-lg bg-[#1A212C] text-xs text-[#EDEBE6] disabled:opacity-35 flex items-center gap-1"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> {t.pathFinder.prev}
                  </button>
                  <div className="text-center px-2 min-w-0">
                    <div className="text-[11px] font-semibold text-[#F5C451] truncate">
                      {(() => {
                        const stepNode = nodeMap.get(currentRoute.nodeIds[stepIndex]);
                        return t.pathFinder.stepOf(
                          stepIndex + 1,
                          currentRoute.nodeIds.length,
                          stepNode ? getNodeDisplayName(stepNode) : '',
                        );
                      })()}
                    </div>
                    {stepIndex < currentRoute.edgeIds.length && (
                      <div className="text-[10px] text-[#8B95A5] truncate">
                        {(() => {
                          const stepEdge = edgeMap.get(currentRoute.edgeIds[stepIndex]);
                          return t.pathFinder.nextAction(stepEdge ? getEdgeLabel(stepEdge) : '');
                        })()}
                      </div>
                    )}
                  </div>
                  <button
                    disabled={stepIndex >= currentRoute.nodeIds.length - 1}
                    onClick={() => handleStep(stepIndex + 1)}
                    className="px-2.5 py-1 rounded-lg bg-[#F5C451] text-[#0C0F14] font-semibold text-xs disabled:opacity-35 flex items-center gap-1"
                  >
                    {t.pathFinder.next} <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
