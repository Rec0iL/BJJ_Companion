import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Box,
  CalendarDays,
  Compass,
  Dices,
  Filter,
  Flame,
  GitBranch,
  Info,
  Plus,
  RefreshCw,
  Route,
  Search,
  Settings,
  Shield,
  ShieldOff,
  Star,
  Tag,
  X,
} from 'lucide-react';
import { DrillModal } from './components/DrillModal';
import { FilterSheet } from './components/FilterSheet';
import { FocusView2D } from './components/FocusView2D';
import { Graph3D, Graph3DHandle } from './components/Graph3D';
import { LegendOverlay } from './components/LegendOverlay';
import { LinkExistingModal } from './components/LinkExistingModal';
import { MediaViewerModal } from './components/MediaViewerModal';
import { NodeEditorModal } from './components/NodeEditorModal';
import { NodeSheet } from './components/NodeSheet';
import { PathFinderSheet } from './components/PathFinderSheet';
import { SearchModal } from './components/SearchModal';
import { SequencesModal } from './components/SequencesModal';
import { SessionLogModal } from './components/SessionLogModal';
import { SettingsModal } from './components/SettingsModal';
import { BUILTIN_NODE_TYPES } from './constants/taxonomy';
import {
  createFullBackupBundle,
  createSubgraphBundle,
  deleteCustomType,
  deleteEdgePermanently,
  deleteMatSession,
  deleteNodePermanently,
  deleteSequence,
  importBundle,
  initializeDatabase,
  mergeDefaultDataset,
  resetEntireDatabase,
  restoreHiddenDefaults,
  saveCustomType,
  saveEdge,
  saveMatSession,
  saveNode,
  saveSequence,
} from './db/database';
import { usePwaUpdater } from './hooks/usePwaUpdater';
import { useI18n } from './i18n/I18nContext';
import {
  BjjEdge,
  BjjNode,
  ExportBundle,
  GraphColorMode,
  GraphFilterState,
  IbjjfRuleset,
  MatSession,
  NodeTypeConfig,
  PathResult,
  SavedSequence,
  ViewMode,
} from './types/graph';
import { filterGraph, getNeighborhood } from './utils/graphAlgorithms';
import { downloadJsonFile, ParsedYouTube, shareOrDownloadJson } from './utils/media';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const RULESET_ORDER: IbjjfRuleset[] = ['all', 'white', 'blue', 'purple', 'brown', 'black'];

export function App() {
  const { lang, supportedLanguages, cycleLang, t, getNodeDisplayName } = useI18n();
  const {
    needRefresh,
    checking: checkingUpdate,
    applyUpdate,
    checkNow,
    dismissUpdate,
  } = usePwaUpdater();
  const graphRef = useRef<Graph3DHandle | null>(null);

  const [loading, setLoading] = useState(true);
  const [nodes, setNodes] = useState<BjjNode[]>([]);
  const [edges, setEdges] = useState<BjjEdge[]>([]);
  const [customTypes, setCustomTypes] = useState<NodeTypeConfig[]>([]);
  const [sequences, setSequences] = useState<SavedSequence[]>([]);
  const [sessions, setSessions] = useState<MatSession[]>([]);
  const [hasDatasetUpdate, setHasDatasetUpdate] = useState(false);

  const [filters, setFilters] = useState<GraphFilterState>({
    modality: 'all',
    aGameOnly: false,
    hideLegLocks: false,
    ruleset: 'all',
    disabledTypes: [],
    perspective: 'all',
    showHidden: false,
    focusDepth: 1,
  });

  const [viewMode, setViewMode] = useState<ViewMode>('3d');
  const [colorMode, setColorMode] = useState<GraphColorMode>('type');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(true);
  const [showAllLabels, setShowAllLabels] = useState(false);
  const [highlightedPath, setHighlightedPath] = useState<PathResult | null>(null);
  const [activeSequenceName, setActiveSequenceName] = useState<string | null>(null);

  // Modals & sheets
  const [searchOpen, setSearchOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [legendOpen, setLegendOpen] = useState(false);
  const [pathOpen, setPathOpen] = useState(false);
  const [drillOpen, setDrillOpen] = useState(false);
  const [sequencesOpen, setSequencesOpen] = useState(false);
  const [draftSequencePath, setDraftSequencePath] = useState<PathResult | null>(null);
  const [sessionsOpen, setSessionsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [editorState, setEditorState] = useState<{
    open: boolean;
    editingNode: BjjNode | null;
    linkFromNode: BjjNode | null;
  }>({ open: false, editingNode: null, linkFromNode: null });

  const [linkModalNode, setLinkModalNode] = useState<BjjNode | null>(null);
  const [mediaViewer, setMediaViewer] = useState<{
    youtube: { title: string; parsed: ParsedYouTube } | null;
    image: { dataUrl: string; caption?: string } | null;
  }>({ youtube: null, image: null });

  const [toast, setToast] = useState<string | null>(null);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2800);
  }, []);

  const reloadFromDb = useCallback(async () => {
    const state = await initializeDatabase();
    setNodes(state.nodes);
    setEdges(state.edges);
    setCustomTypes(state.customTypes);
    setSequences(state.sequences);
    setSessions(state.sessions);
    setHasDatasetUpdate(state.hasDatasetUpdate);
  }, []);

  useEffect(() => {
    reloadFromDb().finally(() => setLoading(false));
  }, [reloadFromDb]);

  // Capture Android/Desktop PWA install prompt
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const allTypes = useMemo(() => [...BUILTIN_NODE_TYPES, ...customTypes], [customTypes]);
  const typeMap = useMemo(() => new Map(allTypes.map((nt) => [nt.id, nt])), [allTypes]);

  const { nodes: visibleNodes, edges: visibleEdges } = useMemo(
    () => filterGraph(nodes, edges, filters),
    [nodes, edges, filters],
  );

  const selectedNode = useMemo(
    () => (sheetOpen && selectedNodeId ? nodes.find((n) => n.id === selectedNodeId) ?? null : null),
    [nodes, selectedNodeId, sheetOpen],
  );

  const focusedNode = useMemo(
    () => (selectedNodeId ? nodes.find((n) => n.id === selectedNodeId) ?? null : null),
    [nodes, selectedNodeId],
  );

  const hiddenCount = useMemo(() => nodes.filter((n) => n.hidden).length, [nodes]);
  const aGameCount = useMemo(
    () => nodes.filter((n) => !n.hidden && n.proficiency === 'a-game').length,
    [nodes],
  );

  const handleSelectNode = useCallback(
    (nodeId: string | null, openSheetInCurrentView = true) => {
      setSelectedNodeId(nodeId);
      if (nodeId) {
        setFocusMode(true);
        setPathOpen(false);
        setLegendOpen(false);
        setHighlightedPath(null);
        setActiveSequenceName(null);
        setSheetOpen(openSheetInCurrentView);
        setTimeout(() => graphRef.current?.focusNode(nodeId, 82), 30);
      } else {
        setSheetOpen(false);
      }
    },
    [],
  );

  const handleSaveNode = async (node: BjjNode, newEdge?: BjjEdge) => {
    await saveNode(node);
    if (newEdge) {
      await saveEdge(newEdge);
    }
    setNodes((prev) => {
      const idx = prev.findIndex((n) => n.id === node.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = node;
        return copy;
      }
      return [...prev, node];
    });
    if (newEdge) {
      setEdges((prev) => [...prev, newEdge]);
    }
    setSelectedNodeId(node.id);
    setSheetOpen(true);
    setFocusMode(true);
    setTimeout(() => graphRef.current?.focusNode(node.id, 84), 80);
    showToast(newEdge ? t.toast.addedAndLinked(node.name) : t.toast.saved(node.name));
  };

  const handleUpdateNode = async (node: BjjNode) => {
    await saveNode(node);
    setNodes((prev) => prev.map((n) => (n.id === node.id ? node : n)));
  };

  const handleDeleteNode = async (nodeId: string) => {
    const target = nodes.find((n) => n.id === nodeId);
    await deleteNodePermanently(nodeId);
    setNodes((prev) => prev.filter((n) => n.id !== nodeId));
    setEdges((prev) => prev.filter((e) => e.source !== nodeId && e.target !== nodeId));
    setSelectedNodeId(null);
    setSheetOpen(false);
    showToast(t.toast.deleted(target ? getNodeDisplayName(target) : 'node'));
  };

  const handleSaveEdge = async (edge: BjjEdge) => {
    await saveEdge(edge);
    setEdges((prev) => [...prev, edge]);
    showToast(t.toast.linkCreated);
  };

  const handleToggleEdgeAGame = async (edge: BjjEdge) => {
    const updated = { ...edge, isAGame: !edge.isAGame };
    await saveEdge(updated);
    setEdges((prev) => prev.map((e) => (e.id === edge.id ? updated : e)));
  };

  const handleDeleteEdge = async (edgeId: string) => {
    await deleteEdgePermanently(edgeId);
    setEdges((prev) => prev.filter((e) => e.id !== edgeId));
    showToast(t.toast.linkRemoved);
  };

  const handleShareCluster = async (root: BjjNode) => {
    const nb = getNeighborhood(visibleEdges, root.id, 2);
    const rootName = getNodeDisplayName(root);
    const bundle = await createSubgraphBundle(`${rootName} System`, nb.nodeIds);
    const slug = rootName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const result = await shareOrDownloadJson(
      `matgraph-${slug}-system.json`,
      `${rootName} System`,
      bundle,
    );
    showToast(
      result === 'shared'
        ? t.toast.sharedSystem(bundle.nodes.length)
        : t.toast.exportedSystem(bundle.nodes.length),
    );
  };

  const handleExportFull = async () => {
    const bundle = await createFullBackupBundle();
    const date = new Date().toISOString().slice(0, 10);
    downloadJsonFile(`matgraph-backup-${date}.json`, bundle);
  };

  const handleExportAGame = async () => {
    const aIds = new Set(nodes.filter((n) => n.proficiency === 'a-game').map((n) => n.id));
    const bundle = await createSubgraphBundle('My BJJ A-Game', aIds);
    await shareOrDownloadJson('matgraph-my-a-game.json', 'My BJJ A-Game', bundle);
  };

  const handleImportJson = async (bundle: ExportBundle, mode: 'merge' | 'replace') => {
    const res = await importBundle(bundle, mode);
    await reloadFromDb();
    showToast(t.toast.imported(res.importedNodes, res.importedEdges));
  };

  const handleHighlightPath = (path: PathResult | null, sequenceLabel: string | null = null) => {
    setHighlightedPath(path);
    setActiveSequenceName(sequenceLabel);
    setSheetOpen(false);
    if (path && path.nodeIds.length > 0) {
      setTimeout(() => graphRef.current?.focusPath(path.nodeIds), 50);
    }
  };

  const handleCycleRuleset = () => {
    const idx = RULESET_ORDER.indexOf(filters.ruleset);
    const next = RULESET_ORDER[(idx + 1) % RULESET_ORDER.length];
    setFilters((f) => ({ ...f, ruleset: next }));
  };

  const activeFilterCount =
    filters.disabledTypes.length +
    (filters.perspective !== 'all' ? 1 : 0) +
    (filters.ruleset !== 'all' ? 1 : 0) +
    (filters.showHidden ? 1 : 0);

  if (loading) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#0C0F14] text-[#EDEBE6] gap-3">
        <div className="w-10 h-10 rounded-xl border-2 border-[#D4AF37] border-t-transparent animate-spin" />
        <div className="text-xs tracking-[0.22em] uppercase text-[#8B95A5]">
          {t.app.loading}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0C0F14]">
      {/* 3D Tactical Graph (kept mounted for instant 3D <-> 2D switching without losing camera) */}
      <div className={viewMode === '3d' ? 'w-full h-full' : 'hidden'}>
        <Graph3D
          ref={graphRef}
          nodes={visibleNodes}
          edges={visibleEdges}
          typeMap={typeMap}
          selectedNodeId={selectedNodeId}
          focusMode={focusMode}
          focusDepth={filters.focusDepth}
          highlightedPath={highlightedPath}
          showAllLabels={showAllLabels}
          colorMode={colorMode}
          getNodeLabel={getNodeDisplayName}
          onSelectNode={(id) => handleSelectNode(id, true)}
        />
      </div>

      {/* 2D Mat-Side Focus Flowchart View */}
      {viewMode === '2d' && (
        <FocusView2D
          nodes={visibleNodes}
          edges={visibleEdges}
          typeMap={typeMap}
          selectedNodeId={selectedNodeId}
          highlightedPath={highlightedPath}
          activeSequenceName={activeSequenceName}
          onSelectNode={(id) => handleSelectNode(id, false)}
          onOpenDetails={(id) => {
            setSelectedNodeId(id);
            setSheetOpen(true);
          }}
          onSwitchTo3D={() => {
            setViewMode('3d');
            if (highlightedPath && highlightedPath.nodeIds.length > 0) {
              setTimeout(() => graphRef.current?.focusPath(highlightedPath.nodeIds), 50);
            } else if (selectedNodeId) {
              setTimeout(() => graphRef.current?.focusNode(selectedNodeId, 82), 50);
            }
          }}
          onSaveChain={(path) => {
            setDraftSequencePath(path);
            setSequencesOpen(true);
          }}
        />
      )}

      {/* TOP FLOATING TACTICAL HUD */}
      <div className="fixed top-0 left-0 right-0 z-20 pointer-events-none safe-top px-3 pt-2 space-y-2">
        {/* Brand + Search Bar + 3D/2D + Language Switch + Settings */}
        <div className="flex items-center gap-1.5 pointer-events-auto max-w-2xl mx-auto">
          <div className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-[#131820]/90 backdrop-blur-md border border-[#242D3B] shrink-0">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#D4AF37] rotate-45" />
            <span className="text-xs font-bold tracking-[0.14em] text-[#EDEBE6]">MATGRAPH</span>
            <span className="hidden md:inline text-[10px] text-[#7E8899] font-mono">
              {visibleNodes.length}·{visibleEdges.length}
            </span>
          </div>

          <button
            onClick={() => setSearchOpen(true)}
            className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl bg-[#131820]/90 backdrop-blur-md border border-[#242D3B] text-left text-xs text-[#8B95A5] hover:border-[#3B82F6]/60 transition min-w-0"
          >
            <Search className="w-3.5 h-3.5 shrink-0 text-[#8B95A5]" />
            <span className="truncate">{t.app.searchPlaceholder}</span>
          </button>

          {/* 3D / 2D Mat-Side View Toggle */}
          <button
            onClick={() => setViewMode((v) => (v === '3d' ? '2d' : '3d'))}
            className={`px-2.5 py-2 rounded-xl backdrop-blur-md border text-[11px] font-bold shrink-0 flex items-center gap-1 transition ${
              viewMode === '2d'
                ? 'bg-[#17282A]/95 border-[#38B2AC] text-[#5EEAD4]'
                : 'bg-[#131820]/90 border-[#242D3B] text-[#EDEBE6]'
            }`}
            title={t.focus2D.title}
          >
            {viewMode === '3d' ? (
              <>
                <GitBranch className="w-3.5 h-3.5 text-[#38B2AC]" />
                <span>{t.app.view2D}</span>
              </>
            ) : (
              <>
                <Box className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>{t.app.view3D}</span>
              </>
            )}
          </button>

          {/* Instant Multi-Language Switcher */}
          <button
            onClick={cycleLang}
            className="px-2 py-2 rounded-xl bg-[#131820]/90 backdrop-blur-md border border-[#242D3B] hover:border-[#D4AF37]/70 text-[11px] font-bold tracking-wider shrink-0 flex items-center gap-0.5 transition"
            aria-label={t.app.languageAria}
            title={t.app.languageAria}
          >
            {supportedLanguages.map((pack, idx) => (
              <span key={pack.code} className="inline-flex items-center gap-0.5">
                {idx > 0 && <span className="text-[#3A4557]">/</span>}
                <span className={lang === pack.code ? 'text-[#D4AF37]' : 'text-[#6B7688]'}>
                  {pack.shortCode}
                </span>
              </span>
            ))}
          </button>

          <button
            onClick={() => setSettingsOpen(true)}
            className="relative p-2 rounded-xl bg-[#131820]/90 backdrop-blur-md border border-[#242D3B] text-[#AEB7C4] hover:text-[#EDEBE6] shrink-0"
            aria-label={t.app.settingsAria}
          >
            <Settings className="w-4 h-4" />
            {hasDatasetUpdate && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#D4AF37]" />
            )}
          </button>
        </div>

        {/* Quick Filter Pill Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pointer-events-auto max-w-2xl mx-auto pb-0.5">
          {/* Modality segmented control */}
          <div className="flex items-center p-0.5 rounded-xl bg-[#131820]/90 backdrop-blur-md border border-[#242D3B] shrink-0">
            {(['all', 'gi', 'nogi'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setFilters((f) => ({ ...f, modality: m }))}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
                  filters.modality === m
                    ? 'bg-[#263246] text-[#EDEBE6]'
                    : 'text-[#8B95A5] hover:text-[#EDEBE6]'
                }`}
              >
                {m === 'all' ? t.app.all : m === 'gi' ? t.app.gi : t.app.nogi}
              </button>
            ))}
          </div>

          {/* Mastery Heatmap Quick Toggle */}
          <button
            onClick={() => setColorMode((m) => (m === 'type' ? 'mastery' : 'type'))}
            className={`shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-medium border backdrop-blur-md flex items-center gap-1 transition ${
              colorMode === 'mastery'
                ? 'bg-[#2B2514]/95 border-[#D4AF37] text-[#F5C451]'
                : 'bg-[#131820]/90 border-[#242D3B] text-[#AEB7C4]'
            }`}
          >
            <Flame className="w-3 h-3" />
            {t.app.heatmap}
          </button>

          {/* A-Game Only */}
          <button
            onClick={() => setFilters((f) => ({ ...f, aGameOnly: !f.aGameOnly }))}
            className={`shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-medium border backdrop-blur-md flex items-center gap-1 transition ${
              filters.aGameOnly
                ? 'bg-[#2B2514]/95 border-[#D4AF37] text-[#F5C451]'
                : 'bg-[#131820]/90 border-[#242D3B] text-[#AEB7C4]'
            }`}
          >
            <Star className={`w-3 h-3 ${filters.aGameOnly ? 'fill-current' : ''}`} />
            {t.app.aGame}
            {aGameCount > 0 ? ` (${aGameCount})` : ''}
          </button>

          {/* IBJJF Belt Ruleset Quick Cycler */}
          <button
            onClick={handleCycleRuleset}
            className={`shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-medium border backdrop-blur-md flex items-center gap-1 transition ${
              filters.ruleset !== 'all'
                ? 'bg-[#1B2638]/95 border-[#D4AF37] text-[#F5C451]'
                : 'bg-[#131820]/90 border-[#242D3B] text-[#AEB7C4]'
            }`}
          >
            <Shield className="w-3 h-3" />
            {filters.ruleset === 'all' ? t.ruleset.all : t.ruleset[filters.ruleset]}
          </button>

          {/* No Leg Locks */}
          <button
            onClick={() => setFilters((f) => ({ ...f, hideLegLocks: !f.hideLegLocks }))}
            className={`shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-medium border backdrop-blur-md flex items-center gap-1 transition ${
              filters.hideLegLocks
                ? 'bg-[#2B171A]/95 border-[#D64545] text-[#F3B0B0]'
                : 'bg-[#131820]/90 border-[#242D3B] text-[#AEB7C4]'
            }`}
          >
            <ShieldOff className="w-3 h-3" />
            {t.app.noLegLocks}
          </button>

          {/* Full Filters */}
          <button
            onClick={() => setFilterOpen(true)}
            className={`shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-medium border backdrop-blur-md flex items-center gap-1 transition ${
              activeFilterCount > 0
                ? 'bg-[#1B2638]/95 border-[#3B82F6] text-[#EDEBE6]'
                : 'bg-[#131820]/90 border-[#242D3B] text-[#AEB7C4]'
            }`}
          >
            <Filter className="w-3 h-3" />
            {t.app.legendAndFilters}
            {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </button>
        </div>

        {/* Active Focus Mode Banner (3D mode) */}
        {viewMode === '3d' && focusedNode && focusMode && (
          <div className="flex justify-center pointer-events-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151D2A]/95 backdrop-blur-md border border-[#3B82F6]/50 text-[11px] text-[#EDEBE6] shadow-lg">
              <span className="text-[#60A5FA] font-semibold">{t.app.focus}</span>
              <span className="max-w-[140px] truncate">{getNodeDisplayName(focusedNode)}</span>
              <button
                onClick={() =>
                  setFilters((f) => ({ ...f, focusDepth: f.focusDepth === 1 ? 2 : 1 }))
                }
                className="px-1.5 py-0.5 rounded bg-[#232F42] text-[10px] text-[#D4AF37]"
              >
                {filters.focusDepth === 1 ? t.app.hop : t.app.hops}
              </button>
              <button
                onClick={() => {
                  setFocusMode(false);
                  setSelectedNodeId(null);
                  setSheetOpen(false);
                  graphRef.current?.resetCamera();
                }}
                className="text-[#8B95A5] hover:text-white flex items-center gap-0.5 pl-1 border-l border-[#2B374B]"
              >
                <X className="w-3 h-3" /> {t.app.fullMap}
              </button>
            </div>
          </div>
        )}

        {/* Active Saved Flow Banner in 3D */}
        {viewMode === '3d' && activeSequenceName && highlightedPath && (
          <div className="flex justify-center pointer-events-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#241E10]/95 backdrop-blur-md border border-[#D4AF37]/70 text-[11px] text-[#F5C451] shadow-lg">
              <Bookmark className="w-3 h-3" />
              <span className="max-w-[180px] truncate font-semibold">
                {t.sequences.playingBanner(activeSequenceName)}
              </span>
              <button
                onClick={() => setViewMode('2d')}
                className="px-1.5 py-0.5 rounded bg-[#362D18] text-[10px] text-[#EDEBE6]"
              >
                {t.app.view2D}
              </button>
              <button
                onClick={() => {
                  setHighlightedPath(null);
                  setActiveSequenceName(null);
                }}
                className="text-[#C8BE9C] hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}

        {/* PWA Instant Update Banner */}
        {needRefresh && (
          <div className="flex justify-center pointer-events-auto">
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#18212F]/96 backdrop-blur-xl border border-[#D4AF37]/75 shadow-2xl max-w-md">
              <RefreshCw className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#EDEBE6] leading-tight">
                  {t.update.readyTitle}
                </div>
                <div className="text-[10px] text-[#9AA5B4] truncate">{t.update.readyDesc}</div>
              </div>
              <button
                onClick={applyUpdate}
                className="px-2.5 py-1.5 rounded-lg bg-[#D4AF37] text-[#0C0F14] text-[11px] font-bold shrink-0"
              >
                {t.update.refreshBtn}
              </button>
              <button
                onClick={dismissUpdate}
                className="p-1 text-[#8B95A5] hover:text-[#EDEBE6] shrink-0"
                aria-label={t.update.laterBtn}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* FLOATING INTERACTIVE 3D NODE & HEATMAP LEGEND */}
      {!selectedNode && !pathOpen && (
        <LegendOverlay
          open={legendOpen}
          nodes={visibleNodes}
          allTypes={allTypes}
          disabledTypes={filters.disabledTypes}
          colorMode={colorMode}
          onChangeColorMode={setColorMode}
          onToggleType={(typeId) =>
            setFilters((f) => ({
              ...f,
              disabledTypes: f.disabledTypes.includes(typeId)
                ? f.disabledTypes.filter((id) => id !== typeId)
                : [...f.disabledTypes, typeId],
            }))
          }
          onClose={() => setLegendOpen(false)}
        />
      )}

      {/* BOTTOM FLOATING DOCK & FAB */}
      {!selectedNode && !pathOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-20 pointer-events-none safe-bottom px-2.5 pb-3 flex items-end justify-between gap-2 max-w-2xl mx-auto">
          {/* Utility Dock */}
          <div className="flex items-center gap-1 p-1.5 rounded-2xl bg-[#131820]/92 backdrop-blur-xl border border-[#242D3B] shadow-2xl pointer-events-auto overflow-x-auto no-scrollbar">
            <button
              onClick={() => {
                setSheetOpen(false);
                setPathOpen(true);
              }}
              className={`px-2.5 py-2 rounded-xl text-xs font-medium flex items-center gap-1 shrink-0 transition ${
                highlightedPath
                  ? 'bg-[#2B2514] text-[#F5C451]'
                  : 'text-[#D5DAE2] hover:bg-[#1D2532]'
              }`}
            >
              <Route className="w-4 h-4 text-[#F5C451]" />
              <span>{t.app.route}</span>
            </button>

            <button
              onClick={() => {
                setDraftSequencePath(null);
                setSequencesOpen(true);
              }}
              className="px-2.5 py-2 rounded-xl text-xs font-medium text-[#D5DAE2] hover:bg-[#1D2532] flex items-center gap-1 shrink-0"
            >
              <Bookmark className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.app.sequences}</span>
            </button>

            <button
              onClick={() => setSessionsOpen(true)}
              className="px-2.5 py-2 rounded-xl text-xs font-medium text-[#D5DAE2] hover:bg-[#1D2532] flex items-center gap-1 shrink-0"
            >
              <CalendarDays className="w-4 h-4 text-[#38B2AC]" />
              <span>{t.app.matLog}</span>
            </button>

            <button
              onClick={() => setDrillOpen(true)}
              className="px-2.5 py-2 rounded-xl text-xs font-medium text-[#D5DAE2] hover:bg-[#1D2532] flex items-center gap-1 shrink-0"
            >
              <Dices className="w-4 h-4 text-[#A78BFA]" />
              <span className="hidden sm:inline">{t.app.drill}</span>
            </button>

            <button
              onClick={() => setLegendOpen((v) => !v)}
              className={`p-2 rounded-xl shrink-0 transition ${
                legendOpen ? 'bg-[#1D2636] text-[#EDEBE6]' : 'text-[#8B95A5] hover:text-[#EDEBE6]'
              }`}
              title={t.legendCard.title}
              aria-label={t.legendCard.title}
            >
              <Info className="w-4 h-4 text-[#3B82F6]" />
            </button>

            {viewMode === '3d' && (
              <>
                <button
                  onClick={() => setShowAllLabels((v) => !v)}
                  className={`p-2 rounded-xl shrink-0 transition ${
                    showAllLabels
                      ? 'bg-[#1D2636] text-[#EDEBE6]'
                      : 'text-[#8B95A5] hover:text-[#EDEBE6]'
                  }`}
                  title={t.app.toggleLabels}
                  aria-label={t.app.toggleLabels}
                >
                  <Tag className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    setHighlightedPath(null);
                    setActiveSequenceName(null);
                    setSelectedNodeId(null);
                    setSheetOpen(false);
                    graphRef.current?.resetCamera();
                  }}
                  className="p-2 rounded-xl shrink-0 text-[#8B95A5] hover:text-[#EDEBE6]"
                  title={t.app.resetCamera}
                  aria-label={t.app.resetCamera}
                >
                  <Compass className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Add Standalone Node FAB */}
          <button
            onClick={() =>
              setEditorState({ open: true, editingNode: null, linkFromNode: null })
            }
            className="pointer-events-auto w-12 h-12 rounded-2xl bg-[#D4AF37] text-[#0C0F14] shadow-xl shadow-black/50 flex items-center justify-center shrink-0 active:scale-95 transition"
            aria-label={t.app.addNewNode}
            title={t.app.addNewNode}
          >
            <Plus className="w-6 h-6 stroke-[2.5]" />
          </button>
        </div>
      )}

      {/* Subtle Toast Banner */}
      {toast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[70] px-4 py-2 rounded-full bg-[#192332]/95 border border-[#D4AF37]/60 text-xs font-medium text-[#EDEBE6] shadow-2xl pointer-events-none">
          {toast}
        </div>
      )}

      {/* NODE INSPECTOR BOTTOM SHEET */}
      <NodeSheet
        node={selectedNode}
        allNodes={nodes}
        edges={visibleEdges}
        typeMap={typeMap}
        onClose={() => {
          setSheetOpen(false);
          if (viewMode === '3d') setSelectedNodeId(null);
        }}
        onSelectNode={(id) => handleSelectNode(id, viewMode === '3d')}
        onUpdateNode={handleUpdateNode}
        onToggleEdgeAGame={handleToggleEdgeAGame}
        onDeleteEdge={handleDeleteEdge}
        onOpenEdit={(n) =>
          setEditorState({ open: true, editingNode: n, linkFromNode: null })
        }
        onOpenAddLinked={(n) =>
          setEditorState({ open: true, editingNode: null, linkFromNode: n })
        }
        onOpenLinkExisting={(n) => setLinkModalNode(n)}
        onShareCluster={handleShareCluster}
        onDeleteNode={handleDeleteNode}
        onOpenYouTube={(title, parsed) =>
          setMediaViewer({ youtube: { title, parsed }, image: null })
        }
        onOpenImage={(dataUrl, caption) =>
          setMediaViewer({ youtube: null, image: { dataUrl, caption } })
        }
      />

      {/* ROUTE / PATH FINDER SHEET */}
      <PathFinderSheet
        open={pathOpen}
        nodes={visibleNodes}
        edges={visibleEdges}
        typeMap={typeMap}
        activePath={highlightedPath}
        onHighlightPath={(p) => handleHighlightPath(p, null)}
        onSavePathAsFlow={(p) => {
          setPathOpen(false);
          setDraftSequencePath(p);
          setSequencesOpen(true);
        }}
        onFocusNode={(nid) => graphRef.current?.focusNode(nid, 78)}
        onClose={() => setPathOpen(false)}
      />

      {/* MODALS */}
      <SearchModal
        open={searchOpen}
        nodes={visibleNodes}
        typeMap={typeMap}
        onSelect={(id) => handleSelectNode(id, viewMode === '3d')}
        onClose={() => setSearchOpen(false)}
      />

      <FilterSheet
        open={filterOpen}
        filters={filters}
        allTypes={allTypes}
        onChange={setFilters}
        onClose={() => setFilterOpen(false)}
      />

      <SequencesModal
        open={sequencesOpen}
        sequences={sequences}
        nodes={visibleNodes}
        edges={visibleEdges}
        typeMap={typeMap}
        draftPath={draftSequencePath}
        onSaveSequence={async (seq) => {
          await saveSequence(seq);
          setSequences((prev) => [seq, ...prev.filter((s) => s.id !== seq.id)]);
          showToast(t.sequences.savedToast(seq.name));
        }}
        onDeleteSequence={async (id) => {
          await deleteSequence(id);
          setSequences((prev) => prev.filter((s) => s.id !== id));
          showToast(t.sequences.deletedToast);
        }}
        onPlaySequence={({ name, path }, mode) => {
          setViewMode(mode);
          handleHighlightPath(path, name);
        }}
        onClose={() => {
          setSequencesOpen(false);
          setDraftSequencePath(null);
        }}
      />

      <SessionLogModal
        open={sessionsOpen}
        sessions={sessions}
        nodes={nodes}
        typeMap={typeMap}
        onSaveSession={async (sess) => {
          await saveMatSession(sess);
          setSessions((prev) => [sess, ...prev.filter((s) => s.id !== sess.id)]);
          showToast(t.sessions.savedToast);
        }}
        onDeleteSession={async (id) => {
          await deleteMatSession(id);
          setSessions((prev) => prev.filter((s) => s.id !== id));
          showToast(t.sessions.deletedToast);
        }}
        onJumpToNode={(nid) => {
          handleSelectNode(nid, true);
        }}
        onClose={() => setSessionsOpen(false)}
      />

      <NodeEditorModal
        open={editorState.open}
        editingNode={editorState.editingNode}
        linkFromNode={editorState.linkFromNode}
        allTypes={allTypes}
        onSave={handleSaveNode}
        onClose={() =>
          setEditorState({ open: false, editingNode: null, linkFromNode: null })
        }
      />

      <LinkExistingModal
        open={Boolean(linkModalNode)}
        anchorNode={linkModalNode}
        allNodes={nodes}
        typeMap={typeMap}
        onSave={handleSaveEdge}
        onClose={() => setLinkModalNode(null)}
      />

      <DrillModal
        open={drillOpen}
        nodes={visibleNodes}
        edges={visibleEdges}
        typeMap={typeMap}
        onJumpTo3D={(id) => handleSelectNode(id, true)}
        onUpdateNode={handleUpdateNode}
        onClose={() => setDrillOpen(false)}
      />

      <SettingsModal
        open={settingsOpen}
        totalNodes={nodes.length}
        totalEdges={edges.length}
        hiddenCount={hiddenCount}
        aGameCount={aGameCount}
        customTypes={customTypes}
        canInstallPwa={Boolean(installPrompt)}
        onTriggerInstallPwa={async () => {
          if (!installPrompt) return;
          await installPrompt.prompt();
          setInstallPrompt(null);
        }}
        checkingUpdate={checkingUpdate}
        onCheckAppUpdate={checkNow}
        onExportFull={handleExportFull}
        onExportAGame={handleExportAGame}
        onImportJson={handleImportJson}
        onAddCustomType={async (cfg) => {
          await saveCustomType(cfg);
          setCustomTypes((prev) => [...prev, cfg]);
        }}
        onDeleteCustomType={async (id) => {
          await deleteCustomType(id);
          setCustomTypes((prev) => prev.filter((c) => c.id !== id));
        }}
        onMergeDefaults={async (includeDeleted) => {
          const res = await mergeDefaultDataset(includeDeleted);
          await reloadFromDb();
          showToast(t.toast.merged(res.addedNodes, res.addedEdges));
        }}
        onRestoreHidden={async () => {
          const count = await restoreHiddenDefaults();
          await reloadFromDb();
          showToast(t.toast.restoredHidden(count));
        }}
        onResetAll={async () => {
          await resetEntireDatabase();
          setSelectedNodeId(null);
          setSheetOpen(false);
          setHighlightedPath(null);
          setActiveSequenceName(null);
          await reloadFromDb();
          showToast(t.toast.resetDone);
        }}
        onClose={() => setSettingsOpen(false)}
      />

      <MediaViewerModal
        youtube={mediaViewer.youtube}
        image={mediaViewer.image}
        onClose={() => setMediaViewer({ youtube: null, image: null })}
      />
    </div>
  );
}

export default App;
