import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Dumbbell,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { BjjNode, MatSession, NodeTypeConfig } from '../types/graph';
import { searchNodes } from '../utils/graphAlgorithms';
import { resolveDefenseTargetNodeId } from '../utils/ibjjfRules';

interface SessionLogModalProps {
  open: boolean;
  sessions: MatSession[];
  nodes: BjjNode[];
  typeMap: Map<string, NodeTypeConfig>;
  onSaveSession: (session: MatSession) => Promise<void>;
  onDeleteSession: (id: string) => Promise<void>;
  onJumpToNode: (nodeId: string) => void;
  onClose: () => void;
}

type BucketKey = 'drilled' | 'hit' | 'caught';

export function SessionLogModal({
  open,
  sessions,
  nodes,
  typeMap,
  onSaveSession,
  onDeleteSession,
  onJumpToNode,
  onClose,
}: SessionLogModalProps) {
  const {
    t,
    getNodeDisplayName,
    getNodeSearchAliases,
    getNodeDescription,
    getTypeShortLabel,
  } = useI18n();

  const [creating, setCreating] = useState(false);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [modality, setModality] = useState<'gi' | 'nogi'>('nogi');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [drilledIds, setDrilledIds] = useState<string[]>([]);
  const [hitIds, setHitIds] = useState<string[]>([]);
  const [caughtIds, setCaughtIds] = useState<string[]>([]);
  const [activeBucket, setActiveBucket] = useState<BucketKey>('drilled');
  const [query, setQuery] = useState('');

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  const pickerResults = useMemo(
    () =>
      searchNodes(nodes, query, 16, {
        getName: getNodeDisplayName,
        getAliases: getNodeSearchAliases,
        getDescription: getNodeDescription,
      }),
    [nodes, query, getNodeDisplayName, getNodeSearchAliases, getNodeDescription],
  );

  // Aggregate most frequent "Got Caught / Stuck In" spots across recent sessions
  const recentTroubleSpots = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of sessions.slice(0, 12)) {
      for (const nid of s.caughtNodeIds) {
        counts.set(nid, (counts.get(nid) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id, count]) => ({ id, count, node: nodeMap.get(id) }))
      .filter((x) => Boolean(x.node));
  }, [sessions, nodeMap]);

  if (!open) return null;

  const addToBucket = (nodeId: string) => {
    const updater = (prev: string[]) => (prev.includes(nodeId) ? prev : [...prev, nodeId]);
    if (activeBucket === 'drilled') setDrilledIds(updater);
    else if (activeBucket === 'hit') setHitIds(updater);
    else setCaughtIds(updater);
    setQuery('');
  };

  const handleSave = async () => {
    const now = Date.now();
    await onSaveSession({
      id: `sess-${now}-${Math.random().toString(36).slice(2, 6)}`,
      date,
      modality,
      title: title.trim() || undefined,
      notes: notes.trim(),
      drilledNodeIds: drilledIds,
      hitNodeIds: hitIds,
      caughtNodeIds: caughtIds,
      createdAt: now,
      updatedAt: now,
    });
    setCreating(false);
    setTitle('');
    setNotes('');
    setDrilledIds([]);
    setHitIds([]);
    setCaughtIds([]);
    setQuery('');
  };

  const renderChipList = (
    ids: string[],
    colorClass: string,
    onRemove?: (id: string) => void,
    isCaught?: boolean,
  ) => (
    <div className="flex flex-wrap gap-1.5">
      {ids.map((id) => {
        const n = nodeMap.get(id);
        if (!n) return null;
        return (
          <span
            key={id}
            className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[11px] border ${colorClass}`}
          >
            <button
              onClick={() => {
                onJumpToNode(isCaught ? resolveDefenseTargetNodeId(id) : id);
                onClose();
              }}
              className="hover:underline flex items-center gap-1"
            >
              <span>{getNodeDisplayName(n)}</span>
              {isCaught && <span className="font-bold opacity-90">{t.sessions.viewEscapes}</span>}
            </button>
            {onRemove && (
              <button onClick={() => onRemove(id)} className="opacity-70 hover:opacity-100">
                <X className="w-3 h-3" />
              </button>
            )}
          </span>
        );
      })}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-xl max-h-[90vh] flex flex-col bg-[#131820] border-t sm:border border-[#2A3446] rounded-t-2xl sm:rounded-2xl overflow-hidden safe-bottom">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#222A36]">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-[#38B2AC]" />
            <div>
              <h2 className="text-sm font-semibold text-[#EDEBE6]">
                {t.sessions.title}{' '}
                {sessions.length > 0 && (
                  <span className="text-[11px] font-normal text-[#8B95A5]">
                    ({t.sessions.totalSessions(sessions.length)})
                  </span>
                )}
              </h2>
              <p className="text-[10px] text-[#8B95A5]">{t.sessions.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!creating && (
              <button
                onClick={() => {
                  setCreating(true);
                  setDate(new Date().toISOString().slice(0, 10));
                }}
                className="px-2.5 py-1.5 rounded-lg bg-[#D4AF37] text-[#0C0F14] text-xs font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                {t.sessions.logNewBtn}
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
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] focus:outline-none"
                />
                <div className="grid grid-cols-2 p-0.5 rounded-xl bg-[#0C0F14] border border-[#273142]">
                  {(['gi', 'nogi'] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setModality(m)}
                      className={`rounded-lg text-xs font-semibold ${
                        modality === m ? 'bg-[#263246] text-[#EDEBE6]' : 'text-[#8B95A5]'
                      }`}
                    >
                      {m === 'gi' ? t.app.gi : t.app.nogi}
                    </button>
                  ))}
                </div>
              </div>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.sessions.titlePlaceholder}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
              />

              {/* Bucket Selector */}
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  onClick={() => setActiveBucket('drilled')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-semibold border flex items-center justify-center gap-1 ${
                    activeBucket === 'drilled'
                      ? 'bg-[#172338] border-[#60A5FA] text-[#93C5FD]'
                      : 'bg-[#0C0F14] border-[#222A36] text-[#8B95A5]'
                  }`}
                >
                  <Dumbbell className="w-3.5 h-3.5" />
                  {t.sessions.drilledLabel.split(' ')[0]} ({drilledIds.length})
                </button>
                <button
                  onClick={() => setActiveBucket('hit')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-semibold border flex items-center justify-center gap-1 ${
                    activeBucket === 'hit'
                      ? 'bg-[#122921] border-[#34D399] text-[#6EE7B7]'
                      : 'bg-[#0C0F14] border-[#222A36] text-[#8B95A5]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {t.sessions.hitLabel.split(' ')[0]} ({hitIds.length})
                </button>
                <button
                  onClick={() => setActiveBucket('caught')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-semibold border flex items-center justify-center gap-1 ${
                    activeBucket === 'caught'
                      ? 'bg-[#2C161A] border-[#E05A5A] text-[#FCA5A5]'
                      : 'bg-[#0C0F14] border-[#222A36] text-[#8B95A5]'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {t.sessions.caughtLabel.split(' ')[0]} ({caughtIds.length})
                </button>
              </div>

              {/* Search & Tag Node into active bucket */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2">
                  <Search className="w-3.5 h-3.5 text-[#8B95A5]" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.sessions.addMovePlaceholder}
                    className="w-full bg-transparent text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
                  />
                </div>
                {query.trim().length > 0 && (
                  <div className="max-h-32 overflow-y-auto tactical-scroll space-y-1 p-1.5 rounded-xl bg-[#0B0E13] border border-[#1E2532]">
                    {pickerResults.map((n) => {
                      const cfg = typeMap.get(n.type);
                      return (
                        <button
                          key={n.id}
                          onClick={() => addToBucket(n.id)}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#192230] text-xs text-[#EDEBE6] flex items-center justify-between"
                        >
                          <span className="truncate">{getNodeDisplayName(n)}</span>
                          <span className="text-[10px] text-[#7E8899] ml-2">
                            + {getTypeShortLabel(cfg, n.type)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Tagged chips preview */}
              {drilledIds.length > 0 && (
                <div>
                  <div className="text-[10px] uppercase text-[#60A5FA] mb-1">
                    {t.sessions.drilledLabel}
                  </div>
                  {renderChipList(
                    drilledIds,
                    'bg-[#172338] border-[#3B82F6]/50 text-[#BFDBFE]',
                    (id) => setDrilledIds((prev) => prev.filter((x) => x !== id)),
                  )}
                </div>
              )}
              {hitIds.length > 0 && (
                <div>
                  <div className="text-[10px] uppercase text-[#34D399] mb-1">
                    {t.sessions.hitLabel}
                  </div>
                  {renderChipList(
                    hitIds,
                    'bg-[#122921] border-[#34D399]/50 text-[#A7F3D0]',
                    (id) => setHitIds((prev) => prev.filter((x) => x !== id)),
                  )}
                </div>
              )}
              {caughtIds.length > 0 && (
                <div>
                  <div className="text-[10px] uppercase text-[#E05A5A] mb-1">
                    {t.sessions.caughtLabel}
                  </div>
                  {renderChipList(
                    caughtIds,
                    'bg-[#2C161A] border-[#E05A5A]/50 text-[#FECACA]',
                    (id) => setCaughtIds((prev) => prev.filter((x) => x !== id)),
                  )}
                </div>
              )}

              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.sessions.notesPlaceholder}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
              />

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setCreating(false)}
                  className="px-4 py-2 rounded-xl bg-[#1A212C] text-xs text-[#AEB7C4]"
                >
                  {t.sessions.cancel}
                </button>
                <button
                  disabled={
                    !notes.trim() &&
                    drilledIds.length === 0 &&
                    hitIds.length === 0 &&
                    caughtIds.length === 0
                  }
                  onClick={handleSave}
                  className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0C0F14] text-xs font-bold disabled:opacity-40"
                >
                  {t.sessions.saveSessionBtn}
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Recent Trouble Spots Quick Escapes */}
              {recentTroubleSpots.length > 0 && (
                <div className="p-3 rounded-xl bg-[#241417]/80 border border-[#E05A5A]/40 space-y-2">
                  <div className="text-[11px] font-semibold text-[#FCA5A5] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {t.sessions.recentWeakSpots}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {recentTroubleSpots.map(({ id, count, node }) => (
                      <button
                        key={id}
                        onClick={() => {
                          onJumpToNode(resolveDefenseTargetNodeId(id));
                          onClose();
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#351B20] border border-[#E05A5A]/50 text-[11px] text-[#FEE2E2] hover:bg-[#472128]"
                      >
                        {getNodeDisplayName(node!)} ({count}×) ·{' '}
                        <span className="font-bold text-[#F5C451]">{t.sessions.viewEscapes}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Session History */}
              {sessions.length === 0 ? (
                <div className="p-6 rounded-xl bg-[#0D1117] border border-[#222A36] text-center text-xs text-[#8B95A5]">
                  {t.sessions.empty}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {sessions.map((s) => (
                    <div
                      key={s.id}
                      className="p-3 rounded-xl bg-[#0D1117] border border-[#242E3F] space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono text-[#D4AF37]">{s.date}</span>
                            <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#1B2330] text-[#9AA5B4]">
                              {s.modality === 'gi' ? t.app.gi : t.app.nogi}
                            </span>
                            {s.title && (
                              <span className="text-xs font-semibold text-[#EDEBE6]">
                                {s.title}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => onDeleteSession(s.id)}
                          className="p-1 text-[#5D697C] hover:text-[#E06C6C]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {s.notes && (
                        <p className="text-xs text-[#C6CDD7] whitespace-pre-wrap leading-relaxed select-text">
                          {s.notes}
                        </p>
                      )}

                      {s.drilledNodeIds.length > 0 && (
                        <div className="space-y-1">
                          <div className="text-[10px] uppercase text-[#60A5FA]">
                            {t.sessions.drilledLabel}
                          </div>
                          {renderChipList(
                            s.drilledNodeIds,
                            'bg-[#172338] border-[#3B82F6]/40 text-[#BFDBFE]',
                          )}
                        </div>
                      )}

                      {s.hitNodeIds.length > 0 && (
                        <div className="space-y-1">
                          <div className="text-[10px] uppercase text-[#34D399]">
                            {t.sessions.hitLabel}
                          </div>
                          {renderChipList(
                            s.hitNodeIds,
                            'bg-[#122921] border-[#34D399]/40 text-[#A7F3D0]',
                          )}
                        </div>
                      )}

                      {s.caughtNodeIds.length > 0 && (
                        <div className="space-y-1">
                          <div className="text-[10px] uppercase text-[#E05A5A]">
                            {t.sessions.caughtLabel}
                          </div>
                          {renderChipList(
                            s.caughtNodeIds,
                            'bg-[#2C161A] border-[#E05A5A]/50 text-[#FECACA]',
                            undefined,
                            true,
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
