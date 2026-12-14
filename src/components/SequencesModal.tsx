import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Box,
  GitBranch,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import {
  BjjEdge,
  BjjNode,
  Modality,
  NodeTypeConfig,
  PathResult,
  SavedSequence,
} from '../types/graph';
import { searchNodes } from '../utils/graphAlgorithms';

interface SequencesModalProps {
  open: boolean;
  sequences: SavedSequence[];
  nodes: BjjNode[];
  edges: BjjEdge[];
  typeMap: Map<string, NodeTypeConfig>;
  draftPath: PathResult | null;
  onSaveSequence: (seq: SavedSequence) => Promise<void>;
  onDeleteSequence: (id: string) => Promise<void>;
  onPlaySequence: (seq: { name: string; path: PathResult }, mode: '3d' | '2d') => void;
  onClose: () => void;
}

const STARTER_TEMPLATES: {
  id: string;
  nameEn: string;
  nameDe: string;
  modality: Modality;
  nodeIds: string[];
}[] = [
  {
    id: 'tpl-closed-mount-armbar',
    nameEn: 'Fundamentals: Closed Guard → Scissor → Mount → Armbar',
    nameDe: 'Grundlagen: Closed Guard → Schere → Mount → Armbar',
    modality: 'both',
    nodeIds: ['grd-closed', 'swp-scissor', 'pos-mount-top', 'ctl-smount', 'sub-armbar-mount'],
  },
  {
    id: 'tpl-nogi-leg-chain',
    nameEn: 'Modern No-Gi: Shin-to-Shin → SLX → Saddle → Inside Heel Hook',
    nameDe: 'Modern No-Gi: Shin-to-Shin → SLX → Saddle → Inside Heel Hook',
    modality: 'nogi',
    nodeIds: ['grd-shin-to-shin', 'grd-slx', 'ctl-saddle', 'sub-inside-heel-hook'],
  },
  {
    id: 'tpl-escape-to-back',
    nameEn: 'Comeback: Side Bottom → Underhook → Coyote → Back → RNC',
    nameDe: 'Comeback: Side Unten → Underhook → Coyote → Rücken → RNC',
    modality: 'both',
    nodeIds: [
      'pos-side-control-bottom',
      'esc-underhook-side',
      'grd-coyote',
      'pos-back-offense',
      'sub-rnc',
    ],
  },
];

function resolveEdgeIds(nodeIds: string[], edges: BjjEdge[]): string[] {
  const edgeIds: string[] = [];
  for (let i = 0; i < nodeIds.length - 1; i++) {
    const match = edges.find((e) => e.source === nodeIds[i] && e.target === nodeIds[i + 1]);
    if (match) edgeIds.push(match.id);
  }
  return edgeIds;
}

export function SequencesModal({
  open,
  sequences,
  nodes,
  edges,
  typeMap,
  draftPath,
  onSaveSequence,
  onDeleteSequence,
  onPlaySequence,
  onClose,
}: SequencesModalProps) {
  const {
    lang,
    t,
    getNodeDisplayName,
    getNodeSearchAliases,
    getNodeDescription,
    getTypeShortLabel,
  } = useI18n();

  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [modality, setModality] = useState<Modality>('both');
  const [stepIds, setStepIds] = useState<string[]>([]);
  const [query, setQuery] = useState('');

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  useEffect(() => {
    if (!open) return;
    if (draftPath && draftPath.nodeIds.length >= 2) {
      setCreating(true);
      const first = nodeMap.get(draftPath.nodeIds[0]);
      const last = nodeMap.get(draftPath.nodeIds[draftPath.nodeIds.length - 1]);
      setName(
        first && last
          ? `${getNodeDisplayName(first)} → ${getNodeDisplayName(last)}`
          : '',
      );
      setDescription('');
      setModality('both');
      setStepIds([...draftPath.nodeIds]);
      setQuery('');
    } else {
      setCreating(false);
    }
  }, [open, draftPath]);

  const pickerResults = useMemo(
    () =>
      searchNodes(nodes, query, 18, {
        getName: getNodeDisplayName,
        getAliases: getNodeSearchAliases,
        getDescription: getNodeDescription,
      }),
    [nodes, query, getNodeDisplayName, getNodeSearchAliases, getNodeDescription],
  );

  if (!open) return null;

  const handleSave = async () => {
    const cleanName = name.trim();
    if (!cleanName || stepIds.length < 2) return;
    const now = Date.now();
    const seq: SavedSequence = {
      id: `seq-${now}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      description: description.trim() || undefined,
      modality,
      nodeIds: stepIds,
      edgeIds: resolveEdgeIds(stepIds, edges),
      createdAt: now,
      updatedAt: now,
    };
    await onSaveSequence(seq);
    setCreating(false);
    setName('');
    setDescription('');
    setStepIds([]);
    setQuery('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-xl max-h-[90vh] flex flex-col bg-[#131820] border-t sm:border border-[#2A3446] rounded-t-2xl sm:rounded-2xl overflow-hidden safe-bottom">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#222A36]">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#D4AF37]" />
            <div>
              <h2 className="text-sm font-semibold text-[#EDEBE6]">{t.sequences.title}</h2>
              <p className="text-[10px] text-[#8B95A5]">{t.sequences.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!creating && (
              <button
                onClick={() => {
                  setCreating(true);
                  setName('');
                  setDescription('');
                  setStepIds([]);
                  setQuery('');
                }}
                className="px-2.5 py-1.5 rounded-lg bg-[#D4AF37] text-[#0C0F14] text-xs font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                {t.sequences.newBtn}
              </button>
            )}
            <button onClick={onClose} className="p-1 text-[#8B95A5] hover:text-[#EDEBE6]">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto tactical-scroll p-4 space-y-4">
          {creating ? (
            <div className="space-y-3">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.sequences.namePlaceholder}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-sm text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none focus:border-[#D4AF37] select-text"
              />
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.sequences.descPlaceholder}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
              />

              <div className="flex items-center gap-1.5">
                {(['both', 'gi', 'nogi'] as Modality[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => setModality(m)}
                    className={`px-2.5 py-1 rounded-lg text-xs border ${
                      modality === m
                        ? 'bg-[#1D2636] border-[#3B82F6] text-[#EDEBE6]'
                        : 'bg-[#0C0F14] border-[#222A36] text-[#8B95A5]'
                    }`}
                  >
                    {m === 'both' ? t.app.all : m === 'gi' ? t.app.gi : t.app.nogi}
                  </button>
                ))}
              </div>

              {/* Current Steps */}
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1.5">
                  {t.sequences.stepsLabel} ({stepIds.length})
                </div>
                <div className="flex flex-wrap items-center gap-1.5 p-2.5 rounded-xl bg-[#0C0F14] border border-[#222A36] min-h-[48px]">
                  {stepIds.map((nid, idx) => {
                    const n = nodeMap.get(nid);
                    return (
                      <span key={`${nid}-${idx}`} className="inline-flex items-center gap-1">
                        {idx > 0 && <ArrowRight className="w-3 h-3 text-[#D4AF37]" />}
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#1A2230] border border-[#2B374B] text-xs text-[#EDEBE6]">
                          <span className="text-[10px] text-[#D4AF37] font-bold">{idx + 1}.</span>
                          {n ? getNodeDisplayName(n) : nid}
                          <button
                            onClick={() =>
                              setStepIds((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="text-[#8B95A5] hover:text-[#E06C6C]"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Search & Append Step */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2">
                  <Search className="w-3.5 h-3.5 text-[#8B95A5]" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.sequences.addStepPlaceholder}
                    className="w-full bg-transparent text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
                  />
                </div>
                <div className="max-h-36 overflow-y-auto tactical-scroll space-y-1 p-1.5 rounded-xl bg-[#0B0E13] border border-[#1E2532]">
                  {pickerResults.map((n) => {
                    const cfg = typeMap.get(n.type);
                    return (
                      <button
                        key={n.id}
                        onClick={() => {
                          setStepIds((prev) => [...prev, n.id]);
                          setQuery('');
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
                        <span className="text-[10px] text-[#7E8899] ml-2">
                          + {getTypeShortLabel(cfg, n.type)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setCreating(false)}
                  className="px-4 py-2 rounded-xl bg-[#1A212C] text-xs text-[#AEB7C4]"
                >
                  {t.sequences.cancel}
                </button>
                <button
                  disabled={!name.trim() || stepIds.length < 2}
                  onClick={handleSave}
                  className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0C0F14] text-xs font-bold disabled:opacity-40"
                >
                  {t.sequences.saveBtn}
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Saved User Sequences */}
              {sequences.length === 0 ? (
                <div className="p-4 rounded-xl bg-[#0D1117] border border-[#222A36] text-center text-xs text-[#8B95A5]">
                  {t.sequences.empty}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {sequences.map((seq) => {
                    const path: PathResult = {
                      nodeIds: seq.nodeIds,
                      edgeIds:
                        seq.edgeIds.length > 0
                          ? seq.edgeIds
                          : resolveEdgeIds(seq.nodeIds, edges),
                    };
                    return (
                      <div
                        key={seq.id}
                        className="p-3 rounded-xl bg-[#0D1117] border border-[#253042] space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-[#EDEBE6] truncate">
                                {seq.name}
                              </span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#1B2330] text-[#9AA5B4] uppercase">
                                {t.sequences.stepCount(seq.nodeIds.length)}
                              </span>
                            </div>
                            {seq.description && (
                              <p className="text-[11px] text-[#8B95A5] mt-0.5">{seq.description}</p>
                            )}
                          </div>
                          <button
                            onClick={() => onDeleteSequence(seq.id)}
                            className="p-1 text-[#5D697C] hover:text-[#E06C6C]"
                            title={t.sequences.deleteBtn}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-1 text-[11px] text-[#AEB7C4]">
                          {seq.nodeIds.map((nid, idx) => {
                            const n = nodeMap.get(nid);
                            return (
                              <span key={`${nid}-${idx}`} className="inline-flex items-center gap-1">
                                {idx > 0 && <ArrowRight className="w-2.5 h-2.5 text-[#D4AF37]" />}
                                <span>{n ? getNodeDisplayName(n) : nid}</span>
                              </span>
                            );
                          })}
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            onClick={() => {
                              onPlaySequence({ name: seq.name, path }, '3d');
                              onClose();
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-[#2B2514] border border-[#D4AF37]/70 text-[11px] font-semibold text-[#F5C451] flex items-center gap-1"
                          >
                            <Box className="w-3.5 h-3.5" />
                            {t.sequences.play3D}
                          </button>
                          <button
                            onClick={() => {
                              onPlaySequence({ name: seq.name, path }, '2d');
                              onClose();
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-[#1A2230] border border-[#2C384C] text-[11px] font-medium text-[#EDEBE6] flex items-center gap-1"
                          >
                            <GitBranch className="w-3.5 h-3.5 text-[#38B2AC]" />
                            {t.sequences.play2D}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Starter Templates */}
              <div className="space-y-2 pt-2 border-t border-[#222A36]">
                <h3 className="text-[11px] uppercase tracking-wider text-[#8B95A5]">
                  {t.sequences.templatesTitle}
                </h3>
                {STARTER_TEMPLATES.map((tpl) => {
                  const tplName = lang === 'de' ? tpl.nameDe : tpl.nameEn;
                  const path: PathResult = {
                    nodeIds: tpl.nodeIds,
                    edgeIds: resolveEdgeIds(tpl.nodeIds, edges),
                  };
                  return (
                    <div
                      key={tpl.id}
                      className="p-2.5 rounded-xl bg-[#0C0F14] border border-[#1E2634] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#D5DAE2] truncate">{tplName}</div>
                        <div className="text-[10px] text-[#7E8899]">
                          {t.sequences.stepCount(tpl.nodeIds.length)}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => {
                            onPlaySequence({ name: tplName, path }, '3d');
                            onClose();
                          }}
                          className="px-2 py-1 rounded-lg bg-[#1D2636] text-[11px] text-[#F5C451] font-medium"
                        >
                          3D
                        </button>
                        <button
                          onClick={() => {
                            onPlaySequence({ name: tplName, path }, '2d');
                            onClose();
                          }}
                          className="px-2 py-1 rounded-lg bg-[#1D2636] text-[11px] text-[#38B2AC] font-medium"
                        >
                          2D
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
