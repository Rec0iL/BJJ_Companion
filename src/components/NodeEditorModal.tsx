import { useEffect, useState } from 'react';
import { ArrowRight, Plus, Save, X } from 'lucide-react';
import {
  BELT_META,
  LINK_TYPE_META,
  PERSPECTIVE_META,
  PROFICIENCY_META,
} from '../constants/taxonomy';
import { useI18n } from '../i18n/I18nContext';
import {
  BeltLevel,
  BjjEdge,
  BjjNode,
  LinkType,
  Modality,
  NodeTypeConfig,
  Perspective,
  Proficiency,
} from '../types/graph';

interface NodeEditorModalProps {
  open: boolean;
  editingNode: BjjNode | null;
  linkFromNode: BjjNode | null;
  allTypes: NodeTypeConfig[];
  onSave: (node: BjjNode, newEdge?: BjjEdge) => void;
  onClose: () => void;
}

export function NodeEditorModal({
  open,
  editingNode,
  linkFromNode,
  allTypes,
  onSave,
  onClose,
}: NodeEditorModalProps) {
  const {
    t,
    getNodeDisplayName,
    getNodeDescription,
    getNodeCues,
    getNodeMistakes,
    getTypeShortLabel,
    getLinkShortLabel,
    getProficiencyLabel,
    getPerspectiveMeta,
    getBeltLabel,
  } = useI18n();

  const [name, setName] = useState('');
  const [aliases, setAliases] = useState('');
  const [type, setType] = useState<string>('sweep');
  const [perspective, setPerspective] = useState<Perspective>('bottom');
  const [modality, setModality] = useState<Modality>('both');
  const [belt, setBelt] = useState<BeltLevel>('blue');
  const [proficiency, setProficiency] = useState<Proficiency>('learning');
  const [description, setDescription] = useState('');
  const [notes, setNotes] = useState('');
  const [cuesText, setCuesText] = useState('');
  const [mistakesText, setMistakesText] = useState('');
  const [tagsText, setTagsText] = useState('');

  // Optional edge fields when creating a linked node
  const [linkDirection, setLinkDirection] = useState<'outgoing' | 'incoming'>('outgoing');
  const [linkType, setLinkType] = useState<LinkType>('transition');
  const [linkLabel, setLinkLabel] = useState('');
  const [linkCondition, setLinkCondition] = useState('');

  useEffect(() => {
    if (!open) return;
    if (editingNode) {
      setName(getNodeDisplayName(editingNode));
      setAliases(editingNode.aliases.join(', '));
      setType(editingNode.type);
      setPerspective(editingNode.perspective);
      setModality(editingNode.modality);
      setBelt(editingNode.belt ?? 'blue');
      setProficiency(editingNode.proficiency);
      setDescription(getNodeDescription(editingNode));
      setNotes(editingNode.notes);
      setCuesText(getNodeCues(editingNode).join('\n'));
      setMistakesText(getNodeMistakes(editingNode).join('\n'));
      setTagsText(editingNode.tags.join(', '));
    } else {
      setName('');
      setAliases('');
      setType(linkFromNode?.type === 'guard' ? 'sweep' : 'position');
      setPerspective(linkFromNode?.perspective ?? 'neutral');
      setModality(linkFromNode?.modality ?? 'both');
      setBelt('blue');
      setProficiency('learning');
      setDescription('');
      setNotes('');
      setCuesText('');
      setMistakesText('');
      setTagsText('custom');
      setLinkDirection('outgoing');
      setLinkType('transition');
      setLinkLabel('');
      setLinkCondition('');
    }
  }, [open, editingNode, linkFromNode]);

  if (!open) return null;

  const handleSave = () => {
    const cleanName = name.trim();
    if (!cleanName) return;

    const now = Date.now();
    const id = editingNode?.id ?? `user-node-${now}-${Math.random().toString(36).slice(2, 7)}`;

    const savedNode: BjjNode = {
      id,
      name: cleanName,
      aliases: aliases
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      type,
      perspective,
      modality,
      belt,
      description: description.trim() || t.editor.defaultCustomDesc,
      notes: notes.trim(),
      cues: cuesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      mistakes: mistakesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      videos: editingNode?.videos ?? [],
      tags: tagsText
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean),
      proficiency,
      isDefault: editingNode?.isDefault ?? false,
      hidden: editingNode?.hidden ?? false,
      datasetVersion: editingNode?.datasetVersion,
      createdAt: editingNode?.createdAt ?? now,
      updatedAt: now,
    };

    let newEdge: BjjEdge | undefined;
    if (!editingNode && linkFromNode) {
      newEdge = {
        id: `user-edge-${now}-${Math.random().toString(36).slice(2, 7)}`,
        source: linkDirection === 'outgoing' ? linkFromNode.id : id,
        target: linkDirection === 'outgoing' ? id : linkFromNode.id,
        type: linkType,
        label: linkLabel.trim() || cleanName,
        condition: linkCondition.trim() || undefined,
        modality,
        isAGame: proficiency === 'a-game',
        isDefault: false,
        hidden: false,
        createdAt: now,
        updatedAt: now,
      };
    }

    onSave(savedNode, newEdge);
    onClose();
  };

  const linkFromName = linkFromNode ? getNodeDisplayName(linkFromNode) : '';

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-xl max-h-[92vh] flex flex-col bg-[#131820] border-t sm:border border-[#273142] rounded-t-2xl sm:rounded-2xl overflow-hidden safe-bottom">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#222A36]">
          <div>
            <h2 className="text-sm font-semibold text-[#EDEBE6]">
              {editingNode
                ? t.editor.editTitle
                : linkFromNode
                  ? t.editor.addLinkedTitle
                  : t.editor.createTitle}
            </h2>
            {linkFromNode && !editingNode && (
              <p className="text-[11px] text-[#8B95A5] flex items-center gap-1 mt-0.5">
                {linkDirection === 'outgoing' ? (
                  <>
                    <span>{linkFromName}</span>
                    <ArrowRight className="w-3 h-3 text-[#D4AF37]" />
                    <span className="text-[#D4AF37]">
                      {name || t.editor.newNodePlaceholderName}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-[#D4AF37]">
                      {name || t.editor.newNodePlaceholderName}
                    </span>
                    <ArrowRight className="w-3 h-3 text-[#D4AF37]" />
                    <span>{linkFromName}</span>
                  </>
                )}
              </p>
            )}
          </div>
          <button onClick={onClose} className="p-1 text-[#8B95A5] hover:text-[#EDEBE6]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto tactical-scroll p-4 space-y-4">
          {/* Link Setup Section when creating linked move */}
          {!editingNode && linkFromNode && (
            <div className="p-3 rounded-xl bg-[#0D1117] border border-[#243043] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-medium">
                  {t.editor.connectionSettings}
                </span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setLinkDirection('outgoing')}
                    className={`px-2 py-0.5 rounded text-[11px] ${
                      linkDirection === 'outgoing'
                        ? 'bg-[#253349] text-[#EDEBE6]'
                        : 'text-[#8B95A5]'
                    }`}
                  >
                    {t.editor.outgoing}
                  </button>
                  <button
                    onClick={() => setLinkDirection('incoming')}
                    className={`px-2 py-0.5 rounded text-[11px] ${
                      linkDirection === 'incoming'
                        ? 'bg-[#253349] text-[#EDEBE6]'
                        : 'text-[#8B95A5]'
                    }`}
                  >
                    {t.editor.incoming}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(LINK_TYPE_META) as LinkType[]).map((lt) => {
                  const meta = LINK_TYPE_META[lt];
                  return (
                    <button
                      key={lt}
                      onClick={() => setLinkType(lt)}
                      className={`px-2 py-1 rounded-lg text-[11px] border flex items-center gap-1 ${
                        linkType === lt
                          ? 'bg-[#1D2532] text-[#EDEBE6]'
                          : 'bg-[#131820] border-[#222A36] text-[#8B95A5]'
                      }`}
                      style={linkType === lt ? { borderColor: meta.color } : undefined}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: meta.color }}
                      />
                      {getLinkShortLabel(lt)}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  value={linkLabel}
                  onChange={(e) => setLinkLabel(e.target.value)}
                  placeholder={t.editor.linkLabelPlaceholder}
                  className="bg-[#131820] border border-[#273142] rounded-lg px-2.5 py-1.5 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
                />
                <input
                  value={linkCondition}
                  onChange={(e) => setLinkCondition(e.target.value)}
                  placeholder={t.editor.linkConditionPlaceholder}
                  className="bg-[#131820] border border-[#273142] rounded-lg px-2.5 py-1.5 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
                />
              </div>
            </div>
          )}

          {/* Core Identity */}
          <div className="space-y-2.5">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
                {t.editor.nameLabel}
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.editor.namePlaceholder}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-sm text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none focus:border-[#3B82F6] select-text"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
                {t.editor.aliasesLabel}
              </label>
              <input
                value={aliases}
                onChange={(e) => setAliases(e.target.value)}
                placeholder={t.editor.aliasesPlaceholder}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
              />
            </div>
          </div>

          {/* Node Type Selector */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1.5">
              {t.editor.nodeTypeLabel}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {allTypes.map((nt) => {
                const active = type === nt.id;
                return (
                  <button
                    key={nt.id}
                    onClick={() => setType(nt.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs border flex items-center gap-1.5 ${
                      active
                        ? 'bg-[#1D2636] text-[#EDEBE6]'
                        : 'bg-[#0C0F14] border-[#222A36] text-[#8B95A5]'
                    }`}
                    style={active ? { borderColor: nt.color } : undefined}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: nt.color }} />
                    {getTypeShortLabel(nt, nt.id)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Perspective, Modality, Belt */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
                {t.editor.perspectiveLabel}
              </label>
              <select
                value={perspective}
                onChange={(e) => setPerspective(e.target.value as Perspective)}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-2.5 py-2 text-xs text-[#EDEBE6] focus:outline-none"
              >
                {(Object.keys(PERSPECTIVE_META) as Perspective[]).map((p) => (
                  <option key={p} value={p}>
                    {getPerspectiveMeta(p).label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
                {t.editor.modalityLabel}
              </label>
              <select
                value={modality}
                onChange={(e) => setModality(e.target.value as Modality)}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-2.5 py-2 text-xs text-[#EDEBE6] focus:outline-none"
              >
                <option value="both">{t.editor.bothModality}</option>
                <option value="gi">{t.editor.giOnly}</option>
                <option value="nogi">{t.editor.nogiOnly}</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
                {t.editor.beltLabel}
              </label>
              <select
                value={belt}
                onChange={(e) => setBelt(e.target.value as BeltLevel)}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-2.5 py-2 text-xs text-[#EDEBE6] focus:outline-none"
              >
                {(Object.keys(BELT_META) as BeltLevel[]).map((b) => (
                  <option key={b} value={b}>
                    {t.editor.beltOption(getBeltLabel(b))}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Proficiency */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1.5">
              {t.editor.masteryLabel}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(PROFICIENCY_META) as Proficiency[]).map((p) => {
                const meta = PROFICIENCY_META[p];
                const active = proficiency === p;
                return (
                  <button
                    key={p}
                    onClick={() => setProficiency(p)}
                    className="px-2.5 py-1 rounded-lg text-xs border transition"
                    style={{
                      color: active ? meta.color : '#8B95A5',
                      borderColor: active ? meta.color : '#222A36',
                      backgroundColor: active ? meta.bg : '#0C0F14',
                    }}
                  >
                    {getProficiencyLabel(p)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description & Personal Notes */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
              {t.editor.descriptionLabel}
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.editor.descriptionPlaceholder}
              className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
              {t.editor.notesLabel}
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.editor.notesPlaceholder}
              className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
            />
          </div>

          {/* Cues & Mistakes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
                {t.editor.cuesLabel}
              </label>
              <textarea
                rows={3}
                value={cuesText}
                onChange={(e) => setCuesText(e.target.value)}
                placeholder={t.editor.cuesPlaceholder}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
                {t.editor.mistakesLabel}
              </label>
              <textarea
                rows={3}
                value={mistakesText}
                onChange={(e) => setMistakesText(e.target.value)}
                placeholder={t.editor.mistakesPlaceholder}
                className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8B95A5] mb-1">
              {t.editor.tagsLabel}
            </label>
            <input
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder={t.editor.tagsPlaceholder}
              className="w-full bg-[#0C0F14] border border-[#273142] rounded-xl px-3 py-2 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
            />
          </div>
        </div>

        <div className="px-4 py-3 border-t border-[#222A36] flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#1A212C] text-[#AEB7C4]"
          >
            {t.editor.cancel}
          </button>
          <button
            disabled={!name.trim()}
            onClick={handleSave}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#D4AF37] text-[#0C0F14] flex items-center gap-1.5 disabled:opacity-40"
          >
            {editingNode ? <Save className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            {editingNode ? t.editor.saveChanges : t.editor.createNode}
          </button>
        </div>
      </div>
    </div>
  );
}
