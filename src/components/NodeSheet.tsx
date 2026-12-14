import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  ChevronDown,
  ChevronUp,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Link2,
  Play,
  Plus,
  Share2,
  Star,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { BELT_META, LINK_TYPE_META, PROFICIENCY_META } from '../constants/taxonomy';
import { deleteNodeMedia, getNodeMedia, saveNodeMedia } from '../db/database';
import { useI18n } from '../i18n/I18nContext';
import {
  BjjEdge,
  BjjNode,
  NodeMedia,
  NodeTypeConfig,
  Proficiency,
  VideoLink,
} from '../types/graph';
import { compressImageFile, ParsedYouTube, parseYouTubeUrl } from '../utils/media';

interface NodeSheetProps {
  node: BjjNode | null;
  allNodes: BjjNode[];
  edges: BjjEdge[];
  typeMap: Map<string, NodeTypeConfig>;
  onClose: () => void;
  onSelectNode: (nodeId: string) => void;
  onUpdateNode: (node: BjjNode) => void;
  onToggleEdgeAGame: (edge: BjjEdge) => void;
  onDeleteEdge: (edgeId: string) => void;
  onOpenEdit: (node: BjjNode) => void;
  onOpenAddLinked: (node: BjjNode) => void;
  onOpenLinkExisting: (node: BjjNode) => void;
  onShareCluster: (node: BjjNode) => void;
  onDeleteNode: (nodeId: string) => void;
  onOpenYouTube: (title: string, parsed: ParsedYouTube) => void;
  onOpenImage: (dataUrl: string, caption?: string) => void;
}

export function NodeSheet({
  node,
  allNodes,
  edges,
  typeMap,
  onClose,
  onSelectNode,
  onUpdateNode,
  onToggleEdgeAGame,
  onDeleteEdge,
  onOpenEdit,
  onOpenAddLinked,
  onOpenLinkExisting,
  onShareCluster,
  onDeleteNode,
  onOpenYouTube,
  onOpenImage,
}: NodeSheetProps) {
  const {
    t,
    getNodeDisplayName,
    getNodeDescription,
    getNodeCues,
    getNodeMistakes,
    getNodeDisplayAliases,
    getEdgeLabel,
    getEdgeCondition,
    getTypeShortLabel,
    getProficiencyLabel,
    getPerspectiveMeta,
    getBeltLabel,
  } = useI18n();

  const [expanded, setExpanded] = useState(false);
  const [tab, setTab] = useState<'flow' | 'details' | 'media'>('flow');
  const [mediaItems, setMediaItems] = useState<NodeMedia[]>([]);
  const [showAddVideo, setShowAddVideo] = useState(false);
  const [videoTitle, setVideoTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const nodeMap = useMemo(() => new Map(allNodes.map((n) => [n.id, n])), [allNodes]);

  useEffect(() => {
    setConfirmDelete(false);
    setShowAddVideo(false);
    if (!node) {
      setMediaItems([]);
      return;
    }
    let alive = true;
    getNodeMedia(node.id).then((items) => {
      if (alive) setMediaItems(items);
    });
    return () => {
      alive = false;
    };
  }, [node?.id]);

  const { outgoing, incoming } = useMemo(() => {
    if (!node) return { outgoing: [], incoming: [] };
    return {
      outgoing: edges.filter((e) => e.source === node.id && nodeMap.has(e.target)),
      incoming: edges.filter((e) => e.target === node.id && nodeMap.has(e.source)),
    };
  }, [node, edges, nodeMap]);

  if (!node) return null;

  const cfg = typeMap.get(node.type);
  const displayName = getNodeDisplayName(node);
  const displayAliases = getNodeDisplayAliases(node);

  const handleProficiency = (prof: Proficiency) => {
    onUpdateNode({ ...node, proficiency: prof });
  };

  const handleToggleHide = () => {
    onUpdateNode({ ...node, hidden: !node.hidden });
  };

  const handleAddVideo = () => {
    const cleanUrl = videoUrl.trim();
    if (!cleanUrl) return;
    const parsed = parseYouTubeUrl(cleanUrl);
    const newVid: VideoLink = {
      id: `vid-${Date.now()}`,
      title:
        videoTitle.trim() ||
        (parsed ? t.nodeSheet.youtubeDefaultTitle : t.nodeSheet.linkDefaultTitle),
      url: cleanUrl,
      startSeconds: parsed?.startSeconds,
    };
    onUpdateNode({ ...node, videos: [...node.videos, newVid] });
    setVideoTitle('');
    setVideoUrl('');
    setShowAddVideo(false);
  };

  const handleRemoveVideo = (vidId: string) => {
    onUpdateNode({ ...node, videos: node.videos.filter((v) => v.id !== vidId) });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { dataUrl, mimeType } = await compressImageFile(file);
      const item: NodeMedia = {
        id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        nodeId: node.id,
        mimeType,
        dataUrl,
        caption: file.name.replace(/\.[^.]+$/, ''),
        createdAt: Date.now(),
      };
      await saveNodeMedia(item);
      setMediaItems((prev) => [...prev, item]);
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDeleteMedia = async (id: string) => {
    await deleteNodeMedia(id);
    setMediaItems((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div
      className={`fixed left-0 right-0 bottom-0 z-30 flex flex-col bg-[#131820]/96 backdrop-blur-xl border-t border-[#2A3446] rounded-t-2xl shadow-2xl transition-all duration-300 safe-bottom ${
        expanded ? 'h-[82vh]' : 'h-[45vh] sm:h-[44vh]'
      }`}
    >
      {/* Drag / Expand Handle */}
      <div className="flex items-center justify-between px-4 pt-2 pb-1.5">
        <button
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-1.5 text-[11px] text-[#8B95A5] hover:text-[#EDEBE6]"
        >
          {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          <span>{expanded ? t.nodeSheet.peekGraph : t.nodeSheet.expandSheet}</span>
        </button>

        <div className="w-10 h-1 rounded-full bg-[#2C3648]" />

        <button
          onClick={onClose}
          className="p-1 text-[#8B95A5] hover:text-[#EDEBE6]"
          aria-label={t.nodeSheet.closeAria}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Header Identity */}
      <div className="px-4 pb-2.5 border-b border-[#222A36]">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 mb-1">
              <span
                className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#1C2330] text-[#EDEBE6]"
                style={{ borderLeft: `3px solid ${cfg?.color ?? '#94A3B8'}` }}
              >
                {getTypeShortLabel(cfg, node.type)}
              </span>
              <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#1C2330] text-[#9AA5B4]">
                {getPerspectiveMeta(node.perspective).badge}
              </span>
              <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#1C2330] text-[#9AA5B4]">
                {node.modality === 'nogi'
                  ? t.app.nogi.toUpperCase()
                  : node.modality === 'gi'
                    ? t.app.gi.toUpperCase()
                    : t.app.all.toUpperCase()}
              </span>
              {node.belt && (
                <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-[#1C2330] text-[#B8C1CE]">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: BELT_META[node.belt].color }}
                  />
                  {getBeltLabel(node.belt)}
                </span>
              )}
              {node.hidden && (
                <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                  {t.nodeSheet.hiddenBadge}
                </span>
              )}
            </div>

            <h2 className="text-base font-bold text-[#EDEBE6] leading-tight">{displayName}</h2>
            {displayAliases.length > 0 && (
              <p className="text-[11px] text-[#7E8899] truncate mt-0.5">
                {displayAliases.join(' · ')}
              </p>
            )}
          </div>
        </div>

        {/* Thumb-friendly Mastery Strip */}
        <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto no-scrollbar">
          {(Object.keys(PROFICIENCY_META) as Proficiency[]).map((prof) => {
            const meta = PROFICIENCY_META[prof];
            const active = node.proficiency === prof;
            return (
              <button
                key={prof}
                onClick={() => handleProficiency(prof)}
                className="shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition flex items-center gap-1"
                style={{
                  color: active ? meta.color : '#7E8899',
                  borderColor: active ? meta.color : '#222A36',
                  backgroundColor: active ? meta.bg : '#0E1218',
                }}
              >
                {prof === 'a-game' && <Star className="w-3 h-3 fill-current" />}
                {getProficiencyLabel(prof)}
              </button>
            );
          })}
        </div>

        {/* Quick Action Row */}
        <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto no-scrollbar">
          <button
            onClick={() => onOpenAddLinked(node)}
            className="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#D4AF37] text-[#0C0F14] flex items-center gap-1 active:scale-95 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            {t.nodeSheet.linkedMove}
          </button>
          <button
            onClick={() => onOpenLinkExisting(node)}
            className="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-[#1B2330] border border-[#2B3648] text-[#EDEBE6] flex items-center gap-1"
          >
            <Link2 className="w-3.5 h-3.5 text-[#3B82F6]" />
            {t.nodeSheet.linkExisting}
          </button>
          <button
            onClick={() => onOpenEdit(node)}
            className="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-[#1B2330] border border-[#2B3648] text-[#EDEBE6] flex items-center gap-1"
          >
            <Edit3 className="w-3.5 h-3.5" />
            {t.nodeSheet.edit}
          </button>
          <button
            onClick={() => onShareCluster(node)}
            className="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-[#1B2330] border border-[#2B3648] text-[#EDEBE6] flex items-center gap-1"
          >
            <Share2 className="w-3.5 h-3.5" />
            {t.nodeSheet.shareSystem}
          </button>
          <button
            onClick={handleToggleHide}
            className="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-[#1B2330] border border-[#2B3648] text-[#9AA5B4] flex items-center gap-1"
          >
            {node.hidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {node.hidden ? t.nodeSheet.unhide : t.nodeSheet.hide}
          </button>
          {!confirmDelete ? (
            <button
              onClick={() => setConfirmDelete(true)}
              className="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-[#1B2330] border border-[#3B2328] text-[#E06C6C] flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t.nodeSheet.delete}
            </button>
          ) : (
            <button
              onClick={() => onDeleteNode(node.id)}
              className="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#D64545] text-white flex items-center gap-1"
            >
              {t.nodeSheet.confirmDelete}
            </button>
          )}
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="grid grid-cols-3 border-b border-[#222A36] text-xs font-medium">
        <button
          onClick={() => setTab('flow')}
          className={`py-2 border-b-2 transition ${
            tab === 'flow'
              ? 'border-[#D4AF37] text-[#EDEBE6]'
              : 'border-transparent text-[#8B95A5]'
          }`}
        >
          {t.nodeSheet.tabFlow(outgoing.length + incoming.length)}
        </button>
        <button
          onClick={() => setTab('details')}
          className={`py-2 border-b-2 transition ${
            tab === 'details'
              ? 'border-[#D4AF37] text-[#EDEBE6]'
              : 'border-transparent text-[#8B95A5]'
          }`}
        >
          {t.nodeSheet.tabDetails}
        </button>
        <button
          onClick={() => setTab('media')}
          className={`py-2 border-b-2 transition ${
            tab === 'media'
              ? 'border-[#D4AF37] text-[#EDEBE6]'
              : 'border-transparent text-[#8B95A5]'
          }`}
        >
          {t.nodeSheet.tabMedia(node.videos.length + mediaItems.length)}
        </button>
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto tactical-scroll px-4 py-3 space-y-4">
        {tab === 'flow' && (
          <>
            <div>
              <h3 className="text-[11px] uppercase tracking-wider text-[#8B95A5] mb-2 flex items-center gap-1.5">
                <ArrowRight className="w-3.5 h-3.5 text-[#38B2AC]" />
                {t.nodeSheet.outgoingTitle(outgoing.length)}
              </h3>
              {outgoing.length === 0 ? (
                <p className="text-xs text-[#6B7688] italic">{t.nodeSheet.outgoingEmpty}</p>
              ) : (
                <div className="space-y-1.5">
                  {outgoing.map((edge) => {
                    const target = nodeMap.get(edge.target)!;
                    const tCfg = typeMap.get(target.type);
                    const lMeta = LINK_TYPE_META[edge.type];
                    return (
                      <div
                        key={edge.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#0D1117] border border-[#202938]"
                      >
                        <button
                          onClick={() => onSelectNode(target.id)}
                          className="flex-1 text-left min-w-0"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: tCfg?.color ?? '#94A3B8' }}
                            />
                            <span className="text-xs font-semibold text-[#EDEBE6] truncate">
                              {getNodeDisplayName(target)}
                            </span>
                            <span
                              className="text-[10px] px-1.5 py-0.2 rounded shrink-0"
                              style={{
                                color: lMeta.color,
                                backgroundColor: 'rgba(255,255,255,0.05)',
                              }}
                            >
                              {getEdgeLabel(edge)}
                            </span>
                          </div>
                          {getEdgeCondition(edge) && (
                            <p className="text-[11px] text-[#7E8899] mt-0.5 pl-4 truncate">
                              {t.nodeSheet.triggerPrefix} {getEdgeCondition(edge)}
                            </p>
                          )}
                        </button>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => onToggleEdgeAGame(edge)}
                            className={`p-1.5 rounded-lg ${
                              edge.isAGame ? 'text-[#D4AF37]' : 'text-[#525E70] hover:text-[#9AA5B4]'
                            }`}
                            title={t.nodeSheet.toggleAGameLink}
                          >
                            <Star className={`w-3.5 h-3.5 ${edge.isAGame ? 'fill-current' : ''}`} />
                          </button>
                          <button
                            onClick={() => onDeleteEdge(edge.id)}
                            className="p-1.5 rounded-lg text-[#525E70] hover:text-[#E06C6C]"
                            title={t.nodeSheet.deleteLink}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-wider text-[#8B95A5] mb-2 flex items-center gap-1.5">
                <ArrowLeft className="w-3.5 h-3.5 text-[#3B82F6]" />
                {t.nodeSheet.incomingTitle(incoming.length)}
              </h3>
              {incoming.length === 0 ? (
                <p className="text-xs text-[#6B7688] italic">{t.nodeSheet.incomingEmpty}</p>
              ) : (
                <div className="space-y-1.5">
                  {incoming.map((edge) => {
                    const src = nodeMap.get(edge.source)!;
                    const sCfg = typeMap.get(src.type);
                    const lMeta = LINK_TYPE_META[edge.type];
                    return (
                      <button
                        key={edge.id}
                        onClick={() => onSelectNode(src.id)}
                        className="w-full text-left flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#0D1117]/80 border border-[#1E2634] hover:border-[#2E3A4E]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: sCfg?.color ?? '#94A3B8' }}
                            />
                            <span className="text-xs font-medium text-[#D5DAE2] truncate">
                              {getNodeDisplayName(src)}
                            </span>
                          </div>
                          {getEdgeCondition(edge) && (
                            <p className="text-[11px] text-[#7E8899] mt-0.5 pl-4 truncate">
                              {getEdgeCondition(edge)}
                            </p>
                          )}
                        </div>
                        <span
                          className="text-[10px] px-1.5 py-0.5 rounded shrink-0"
                          style={{ color: lMeta.color }}
                        >
                          {getEdgeLabel(edge)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}

        {tab === 'details' && (
          <div className="space-y-4">
            <p className="text-xs text-[#D5DAE2] leading-relaxed select-text">
              {getNodeDescription(node)}
            </p>

            {/* Personal Notes */}
            <div className="p-3 rounded-xl bg-[#0D1117] border border-[#243043]">
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-semibold">
                  {t.nodeSheet.personalNotes}
                </h4>
                <button
                  onClick={() => onOpenEdit(node)}
                  className="text-[11px] text-[#3B82F6] hover:underline"
                >
                  {t.nodeSheet.editNotes}
                </button>
              </div>
              {node.notes ? (
                <p className="text-xs text-[#EDEBE6] whitespace-pre-wrap leading-relaxed select-text">
                  {node.notes}
                </p>
              ) : (
                <p className="text-xs text-[#6B7688] italic">{t.nodeSheet.noNotes}</p>
              )}
            </div>

            {/* Key Cues */}
            {getNodeCues(node).length > 0 && (
              <div>
                <h4 className="text-[11px] uppercase tracking-wider text-[#4EA874] font-semibold mb-1.5">
                  {t.nodeSheet.keyCues}
                </h4>
                <ul className="space-y-1.5">
                  {getNodeCues(node).map((cue, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-[#D5DAE2] flex items-start gap-2 select-text"
                    >
                      <span className="text-[#4EA874] mt-0.5">▪</span>
                      <span>{cue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Common Mistakes */}
            {getNodeMistakes(node).length > 0 && (
              <div>
                <h4 className="text-[11px] uppercase tracking-wider text-[#E06C6C] font-semibold mb-1.5">
                  {t.nodeSheet.commonMistakes}
                </h4>
                <ul className="space-y-1.5">
                  {getNodeMistakes(node).map((m, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-[#C6CDD7] flex items-start gap-2 select-text"
                    >
                      <span className="text-[#E06C6C] mt-0.5">✕</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {node.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {node.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-[#1B222E] text-[#8B95A5]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'media' && (
          <div className="space-y-4">
            {/* YouTube / Video References */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[11px] uppercase tracking-wider text-[#8B95A5] flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-[#D64545]" />
                  {t.nodeSheet.videosTitle}
                </h4>
                <button
                  onClick={() => setShowAddVideo((v) => !v)}
                  className="text-[11px] text-[#D4AF37] font-medium flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> {t.nodeSheet.addLink}
                </button>
              </div>

              {showAddVideo && (
                <div className="p-3 mb-2.5 rounded-xl bg-[#0D1117] border border-[#273142] space-y-2">
                  <input
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                    placeholder={t.nodeSheet.videoTitlePlaceholder}
                    className="w-full bg-[#131820] border border-[#273142] rounded-lg px-2.5 py-1.5 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
                  />
                  <input
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder={t.nodeSheet.videoUrlPlaceholder}
                    className="w-full bg-[#131820] border border-[#273142] rounded-lg px-2.5 py-1.5 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setShowAddVideo(false)}
                      className="px-2.5 py-1 rounded-lg text-[11px] text-[#8B95A5]"
                    >
                      {t.nodeSheet.cancel}
                    </button>
                    <button
                      disabled={!videoUrl.trim()}
                      onClick={handleAddVideo}
                      className="px-3 py-1 rounded-lg text-[11px] font-semibold bg-[#D4AF37] text-[#0C0F14] disabled:opacity-40"
                    >
                      {t.nodeSheet.saveVideo}
                    </button>
                  </div>
                </div>
              )}

              {node.videos.length === 0 ? (
                <p className="text-xs text-[#6B7688] italic">{t.nodeSheet.noVideos}</p>
              ) : (
                <div className="space-y-2">
                  {node.videos.map((v) => {
                    const parsed = parseYouTubeUrl(v.url, v.startSeconds);
                    return (
                      <div
                        key={v.id}
                        className="flex items-center gap-3 p-2 rounded-xl bg-[#0D1117] border border-[#222A36]"
                      >
                        {parsed ? (
                          <button
                            onClick={() => onOpenYouTube(v.title, parsed)}
                            className="relative w-20 h-12 rounded-lg overflow-hidden shrink-0 bg-black group"
                          >
                            <img
                              src={parsed.thumbnailUrl}
                              alt={v.title}
                              className="w-full h-full object-cover opacity-80 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-6 h-6 rounded-full bg-[#D64545]/90 flex items-center justify-center">
                                <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                              </div>
                            </div>
                          </button>
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-[#1A212C] flex items-center justify-center shrink-0">
                            <Video className="w-4 h-4 text-[#8B95A5]" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-[#EDEBE6] truncate">{v.title}</div>
                          <div className="flex items-center gap-2 mt-1">
                            {parsed && (
                              <button
                                onClick={() => onOpenYouTube(v.title, parsed)}
                                className="text-[11px] text-[#D4AF37] font-medium hover:underline"
                              >
                                {t.nodeSheet.playHere}
                              </button>
                            )}
                            <a
                              href={parsed ? parsed.watchUrl : v.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] text-[#60A5FA] flex items-center gap-0.5 hover:underline"
                            >
                              {t.nodeSheet.openYouTube} <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemoveVideo(v.id)}
                          className="p-1.5 text-[#5D697C] hover:text-[#E06C6C]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Offline Local Photos / Diagrams */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[11px] uppercase tracking-wider text-[#8B95A5] flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-[#3B82F6]" />
                  {t.nodeSheet.photosTitle}
                </h4>
                <button
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="text-[11px] text-[#3B82F6] font-medium flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />{' '}
                  {uploading ? t.nodeSheet.saving : t.nodeSheet.addPhoto}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>

              {mediaItems.length === 0 ? (
                <p className="text-xs text-[#6B7688] italic">{t.nodeSheet.noPhotos}</p>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {mediaItems.map((img) => (
                    <div
                      key={img.id}
                      className="relative group aspect-square rounded-xl overflow-hidden bg-[#0C0F14] border border-[#242D3B]"
                    >
                      <button
                        onClick={() => onOpenImage(img.dataUrl, img.caption)}
                        className="w-full h-full"
                      >
                        <img
                          src={img.dataUrl}
                          alt={img.caption || 'Diagram'}
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <button
                        onClick={() => handleDeleteMedia(img.id)}
                        className="absolute top-1 right-1 p-1 rounded-full bg-black/70 text-[#E06C6C]"
                        aria-label={t.nodeSheet.deleteImageAria}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
