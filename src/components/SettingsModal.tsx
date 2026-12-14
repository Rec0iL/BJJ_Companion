import { useRef, useState } from 'react';
import {
  Download,
  Eye,
  Globe,
  Plus,
  RefreshCw,
  RotateCcw,
  Share2,
  Smartphone,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { CUSTOM_SHAPE_OPTIONS } from '../constants/taxonomy';
import { useI18n } from '../i18n/I18nContext';
import { ExportBundle, NodeShape, NodeTypeConfig } from '../types/graph';

interface SettingsModalProps {
  open: boolean;
  totalNodes: number;
  totalEdges: number;
  hiddenCount: number;
  aGameCount: number;
  customTypes: NodeTypeConfig[];
  canInstallPwa: boolean;
  onTriggerInstallPwa: () => void;
  checkingUpdate: boolean;
  onCheckAppUpdate: () => Promise<'updating' | 'up-to-date' | 'offline'>;
  onExportFull: () => void;
  onExportAGame: () => void;
  onImportJson: (bundle: ExportBundle, mode: 'merge' | 'replace') => Promise<void>;
  onAddCustomType: (cfg: NodeTypeConfig) => void;
  onDeleteCustomType: (id: string) => void;
  onMergeDefaults: (includeDeleted: boolean) => Promise<void>;
  onRestoreHidden: () => Promise<void>;
  onResetAll: () => Promise<void>;
  onClose: () => void;
}

export function SettingsModal({
  open,
  totalNodes,
  totalEdges,
  hiddenCount,
  aGameCount,
  customTypes,
  canInstallPwa,
  onTriggerInstallPwa,
  checkingUpdate,
  onCheckAppUpdate,
  onExportFull,
  onExportAGame,
  onImportJson,
  onAddCustomType,
  onDeleteCustomType,
  onMergeDefaults,
  onRestoreHidden,
  onResetAll,
  onClose,
}: SettingsModalProps) {
  const { lang, setLang, supportedLanguages, t, getShapeLabel } = useI18n();

  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Custom node type builder
  const [newTypeName, setNewTypeName] = useState('');
  const [newTypeColor, setNewTypeColor] = useState('#E879F9');
  const [newTypeShape, setNewTypeShape] = useState<NodeShape>('sphere');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as ExportBundle;
      await onImportJson(parsed, importMode);
      setStatusMsg(t.settings.statusImported(parsed.name || file.name, importMode));
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : t.settings.statusParseError);
    } finally {
      e.target.value = '';
    }
  };

  const handleCreateCustomType = () => {
    const clean = newTypeName.trim();
    if (!clean) return;
    const id = `custom-${clean.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36).slice(-3)}`;
    onAddCustomType({
      id,
      label: clean,
      shortLabel: clean.slice(0, 12),
      color: newTypeColor,
      shape: newTypeShape,
      scale: 1.05,
      category: 'action',
      description: t.settings.customTypeDefaultDesc,
      isCustom: true,
    });
    setNewTypeName('');
    setStatusMsg(t.settings.statusCustomTypeAdded(clean));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#131820] border-t sm:border border-[#2A3446] rounded-t-2xl sm:rounded-2xl overflow-hidden safe-bottom">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#222A36]">
          <h2 className="text-sm font-semibold text-[#EDEBE6]">{t.settings.title}</h2>
          <button onClick={onClose} className="p-1 text-[#8B95A5] hover:text-[#EDEBE6]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto tactical-scroll p-4 space-y-5">
          {statusMsg && (
            <div className="px-3 py-2 rounded-xl bg-[#1A2838] border border-[#3B82F6]/50 text-xs text-[#DDE8FA]">
              {statusMsg}
            </div>
          )}

          {/* Language Switcher */}
          <div className="p-3.5 rounded-xl bg-[#0D1117] border border-[#243043] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs font-semibold text-[#EDEBE6]">
                  {t.settings.languageSection}
                </span>
              </div>
              <div className="flex flex-wrap gap-1 p-0.5 rounded-lg bg-[#131820] border border-[#273142]">
                {supportedLanguages.map((pack) => (
                  <button
                    key={pack.code}
                    onClick={() => setLang(pack.code)}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                      lang === pack.code
                        ? 'bg-[#D4AF37] text-[#0C0F14]'
                        : 'text-[#8B95A5] hover:text-[#EDEBE6]'
                    }`}
                  >
                    {pack.nativeName}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-[11px] text-[#8B95A5]">{t.settings.languageHint}</p>
          </div>

          {/* Local Storage Summary */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-xl bg-[#0C0F14] border border-[#222A36] text-center">
              <div className="text-base font-bold text-[#EDEBE6]">{totalNodes}</div>
              <div className="text-[10px] uppercase text-[#8B95A5]">{t.settings.nodesLocal}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0C0F14] border border-[#222A36] text-center">
              <div className="text-base font-bold text-[#EDEBE6]">{totalEdges}</div>
              <div className="text-[10px] uppercase text-[#8B95A5]">{t.settings.transitions}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0C0F14] border border-[#222A36] text-center">
              <div className="text-base font-bold text-[#D4AF37]">{aGameCount}</div>
              <div className="text-[10px] uppercase text-[#8B95A5]">{t.settings.aGame}</div>
            </div>
          </div>

          {/* Install on Phone */}
          <div className="p-3.5 rounded-xl bg-[#0D1117] border border-[#243043] space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-[#EDEBE6] flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#D4AF37]" />
                {t.settings.installTitle}
              </h3>
              {canInstallPwa && (
                <button
                  onClick={onTriggerInstallPwa}
                  className="px-2.5 py-1 rounded-lg bg-[#D4AF37] text-[#0C0F14] text-[11px] font-semibold"
                >
                  {t.settings.installNow}
                </button>
              )}
            </div>
            <p className="text-[11px] text-[#9AA5B4] leading-relaxed">
              <strong className="text-[#EDEBE6]">{t.settings.installIosLabel}</strong>{' '}
              {t.settings.installIosText}{' '}
              <strong className="text-[#EDEBE6]">{t.settings.installAndroidLabel}</strong>{' '}
              {t.settings.installAndroidText} {t.settings.installOfflineNote}
            </p>
            <button
              disabled={checkingUpdate}
              onClick={async () => {
                const res = await onCheckAppUpdate();
                if (res === 'offline') setStatusMsg(t.update.offlineMsg);
                else if (res === 'updating') setStatusMsg(t.update.updateFound);
                else setStatusMsg(t.update.upToDate);
              }}
              className="w-full mt-1 py-2 rounded-lg bg-[#161E2B] border border-[#2A374C] text-xs font-medium text-[#EDEBE6] flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#D4AF37] ${checkingUpdate ? 'animate-spin' : ''}`} />
              {checkingUpdate ? t.update.checkingBtn : t.update.checkBtn}
            </button>
          </div>

          {/* Backup & Sharing */}
          <div className="space-y-2.5">
            <h3 className="text-[11px] uppercase tracking-wider text-[#8B95A5]">
              {t.settings.backupTitle}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  onExportFull();
                  setStatusMsg(t.settings.statusExportedFull);
                }}
                className="px-3 py-2.5 rounded-xl bg-[#1A212C] border border-[#2A3446] text-xs font-medium text-[#EDEBE6] flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-[#3B82F6]" />
                {t.settings.fullBackupBtn}
              </button>
              <button
                disabled={aGameCount === 0}
                onClick={() => {
                  onExportAGame();
                  setStatusMsg(t.settings.statusExportedAGame);
                }}
                className="px-3 py-2.5 rounded-xl bg-[#1A212C] border border-[#2A3446] text-xs font-medium text-[#D4AF37] flex items-center justify-center gap-1.5 disabled:opacity-40"
              >
                <Share2 className="w-3.5 h-3.5" />
                {t.settings.shareAGameBtn}
              </button>
            </div>

            <div className="p-3 rounded-xl bg-[#0C0F14] border border-[#222A36] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#C6CDD7] font-medium">{t.settings.importTitle}</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setImportMode('merge')}
                    className={`px-2 py-0.5 rounded text-[11px] ${
                      importMode === 'merge' ? 'bg-[#253349] text-[#EDEBE6]' : 'text-[#8B95A5]'
                    }`}
                  >
                    {t.settings.merge}
                  </button>
                  <button
                    onClick={() => setImportMode('replace')}
                    className={`px-2 py-0.5 rounded text-[11px] ${
                      importMode === 'replace' ? 'bg-[#422026] text-[#F3B0B0]' : 'text-[#8B95A5]'
                    }`}
                  >
                    {t.settings.replaceAll}
                  </button>
                </div>
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2 rounded-lg bg-[#1A2230] border border-[#2C374A] text-xs text-[#EDEBE6] flex items-center justify-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5 text-[#4EA874]" />
                {t.settings.chooseJsonBtn}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>
          </div>

          {/* Custom Node Types */}
          <div className="space-y-2.5">
            <h3 className="text-[11px] uppercase tracking-wider text-[#8B95A5]">
              {t.settings.customTypesTitle}
            </h3>
            <div className="p-3 rounded-xl bg-[#0C0F14] border border-[#222A36] space-y-2.5">
              <div className="flex gap-2">
                <input
                  value={newTypeName}
                  onChange={(e) => setNewTypeName(e.target.value)}
                  placeholder={t.settings.customTypePlaceholder}
                  className="flex-1 bg-[#131820] border border-[#273142] rounded-lg px-2.5 py-1.5 text-xs text-[#EDEBE6] placeholder-[#6B7688] focus:outline-none select-text"
                />
                <input
                  type="color"
                  value={newTypeColor}
                  onChange={(e) => setNewTypeColor(e.target.value)}
                  className="w-9 h-8 rounded bg-transparent border border-[#273142] cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <select
                  value={newTypeShape}
                  onChange={(e) => setNewTypeShape(e.target.value as NodeShape)}
                  className="bg-[#131820] border border-[#273142] rounded-lg px-2.5 py-1.5 text-xs text-[#EDEBE6]"
                >
                  {CUSTOM_SHAPE_OPTIONS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {t.settings.shapePrefix} {getShapeLabel(s.id)}
                    </option>
                  ))}
                </select>
                <button
                  disabled={!newTypeName.trim()}
                  onClick={handleCreateCustomType}
                  className="px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#0C0F14] text-xs font-semibold flex items-center gap-1 disabled:opacity-40"
                >
                  <Plus className="w-3.5 h-3.5" /> {t.settings.addTypeBtn}
                </button>
              </div>

              {customTypes.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {customTypes.map((ct) => (
                    <span
                      key={ct.id}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#19212D] border border-[#283345] text-xs text-[#EDEBE6]"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: ct.color }}
                      />
                      {ct.label}
                      <button
                        onClick={() => onDeleteCustomType(ct.id)}
                        className="text-[#8B95A5] hover:text-[#E06C6C]"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Default Dataset Management */}
          <div className="space-y-2">
            <h3 className="text-[11px] uppercase tracking-wider text-[#8B95A5]">
              {t.settings.encyclopediaTitle}
            </h3>
            <div className="space-y-1.5">
              <button
                onClick={async () => {
                  await onMergeDefaults(false);
                  setStatusMsg(t.settings.statusMergedDefaults);
                }}
                className="w-full px-3 py-2 rounded-xl bg-[#161C26] border border-[#242E3F] text-xs text-[#EDEBE6] flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 text-[#38B2AC]" />
                  {t.settings.mergeDefaultsBtn}
                </span>
              </button>

              {hiddenCount > 0 && (
                <button
                  onClick={async () => {
                    await onRestoreHidden();
                    setStatusMsg(t.settings.statusRestoredHidden(hiddenCount));
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[#161C26] border border-[#242E3F] text-xs text-[#EDEBE6] flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Eye className="w-3.5 h-3.5 text-[#3B82F6]" />
                    {t.settings.unhideAllBtn(hiddenCount)}
                  </span>
                </button>
              )}

              {!confirmReset ? (
                <button
                  onClick={() => setConfirmReset(true)}
                  className="w-full px-3 py-2 rounded-xl bg-[#1F1417] border border-[#44242A] text-xs text-[#E06C6C] flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {t.settings.resetAllBtn}
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => setConfirmReset(false)}
                    className="flex-1 py-2 rounded-xl bg-[#1A212C] text-xs text-[#AEB7C4]"
                  >
                    {t.settings.cancel}
                  </button>
                  <button
                    onClick={async () => {
                      await onResetAll();
                      setConfirmReset(false);
                      setStatusMsg(t.settings.statusReset);
                    }}
                    className="flex-1 py-2 rounded-xl bg-[#D64545] text-xs font-semibold text-white"
                  >
                    {t.settings.confirmResetBtn}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
