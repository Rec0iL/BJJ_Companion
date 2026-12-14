import { Eye, Filter, RotateCcw, Shield, X } from 'lucide-react';
import { BELT_META, LINK_TYPE_META, PERSPECTIVE_META } from '../constants/taxonomy';
import { useI18n } from '../i18n/I18nContext';
import {
  GraphFilterState,
  IbjjfRuleset,
  LinkType,
  NodeTypeConfig,
  Perspective,
} from '../types/graph';

interface FilterSheetProps {
  open: boolean;
  filters: GraphFilterState;
  allTypes: NodeTypeConfig[];
  onChange: (next: GraphFilterState) => void;
  onClose: () => void;
}

export function FilterSheet({ open, filters, allTypes, onChange, onClose }: FilterSheetProps) {
  const { t, getTypeLabel, getLinkLabel, getPerspectiveMeta, getShapeLabel } = useI18n();

  if (!open) return null;

  const toggleType = (typeId: string) => {
    const exists = filters.disabledTypes.includes(typeId);
    const disabledTypes = exists
      ? filters.disabledTypes.filter((id) => id !== typeId)
      : [...filters.disabledTypes, typeId];
    onChange({ ...filters, disabledTypes });
  };

  const resetFilters = () => {
    onChange({
      modality: 'all',
      aGameOnly: false,
      hideLegLocks: false,
      ruleset: 'all',
      disabledTypes: [],
      perspective: 'all',
      showHidden: false,
      focusDepth: 1,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-lg max-h-[85vh] flex flex-col bg-[#131820] border-t sm:border border-[#2A3446] rounded-t-2xl sm:rounded-2xl overflow-hidden safe-bottom">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#222A36]">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#D4AF37]" />
            <h2 className="text-sm font-semibold text-[#EDEBE6]">{t.filterSheet.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={resetFilters}
              className="text-[11px] text-[#8B95A5] hover:text-[#EDEBE6] flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> {t.filterSheet.reset}
            </button>
            <button onClick={onClose} className="p-1 text-[#8B95A5] hover:text-[#EDEBE6]">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto tactical-scroll p-4 space-y-4">
          {/* IBJJF Belt Ruleset Filter */}
          <div className="p-3 rounded-xl bg-[#0D1117] border border-[#242E3F] space-y-2">
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
              <h3 className="text-[11px] uppercase tracking-wider text-[#EDEBE6] font-semibold">
                {t.ruleset.title}
              </h3>
            </div>
            <p className="text-[11px] text-[#8B95A5]">{t.ruleset.hint}</p>
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'white', 'blue', 'purple', 'brown', 'black'] as IbjjfRuleset[]).map(
                (rs) => {
                  const active = filters.ruleset === rs;
                  const dotColor = rs === 'all' ? '#D4AF37' : BELT_META[rs].color;
                  return (
                    <button
                      key={rs}
                      onClick={() => onChange({ ...filters, ruleset: rs })}
                      className={`px-2.5 py-1.5 rounded-lg text-xs border flex items-center gap-1.5 transition ${
                        active
                          ? 'bg-[#1D2636] border-[#D4AF37] text-[#EDEBE6] font-semibold'
                          : 'bg-[#0C0F14] border-[#222A36] text-[#8B95A5]'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: dotColor }}
                      />
                      {t.ruleset[rs]}
                    </button>
                  );
                },
              )}
            </div>
          </div>

          {/* Node Type Legend & Toggle */}
          <div>
            <h3 className="text-[11px] uppercase tracking-wider text-[#8B95A5] mb-2">
              {t.filterSheet.nodeTypesTitle}
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {allTypes.map((nt) => {
                const enabled = !filters.disabledTypes.includes(nt.id);
                return (
                  <button
                    key={nt.id}
                    onClick={() => toggleType(nt.id)}
                    className={`px-3 py-2 rounded-xl border text-left flex items-center justify-between transition ${
                      enabled
                        ? 'bg-[#171E2A] border-[#2C384C] text-[#EDEBE6]'
                        : 'bg-[#0C0F14] border-[#1B222E] text-[#5B6678] opacity-60'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-xs font-medium truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: nt.color }}
                      />
                      <span className="truncate">{getTypeLabel(nt, nt.id)}</span>
                    </span>
                    <span className="text-[10px] uppercase text-[#7E8899] ml-1">
                      {getShapeLabel(nt.shape).slice(0, 4)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Perspective Filter */}
          <div>
            <h3 className="text-[11px] uppercase tracking-wider text-[#8B95A5] mb-2">
              {t.filterSheet.perspectiveTitle}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => onChange({ ...filters, perspective: 'all' })}
                className={`px-2.5 py-1.5 rounded-lg text-xs border ${
                  filters.perspective === 'all'
                    ? 'bg-[#1D2636] border-[#3B82F6] text-[#EDEBE6]'
                    : 'bg-[#0C0F14] border-[#222A36] text-[#8B95A5]'
                }`}
              >
                {t.filterSheet.allPerspectives}
              </button>
              {(Object.keys(PERSPECTIVE_META) as Perspective[]).map((p) => (
                <button
                  key={p}
                  onClick={() => onChange({ ...filters, perspective: p })}
                  className={`px-2.5 py-1.5 rounded-lg text-xs border ${
                    filters.perspective === p
                      ? 'bg-[#1D2636] border-[#3B82F6] text-[#EDEBE6]'
                      : 'bg-[#0C0F14] border-[#222A36] text-[#8B95A5]'
                  }`}
                >
                  {getPerspectiveMeta(p).label}
                </button>
              ))}
            </div>
          </div>

          {/* Focus Depth & Extra Toggles */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() =>
                onChange({ ...filters, focusDepth: filters.focusDepth === 1 ? 2 : 1 })
              }
              className="p-2.5 rounded-xl bg-[#0D1117] border border-[#242E3F] text-left"
            >
              <div className="text-[10px] uppercase text-[#8B95A5]">
                {t.filterSheet.focusDepthTitle}
              </div>
              <div className="text-xs font-semibold text-[#EDEBE6] mt-0.5">
                {t.filterSheet.focusDepthValue(filters.focusDepth)}
              </div>
            </button>
            <button
              onClick={() => onChange({ ...filters, showHidden: !filters.showHidden })}
              className={`p-2.5 rounded-xl border text-left ${
                filters.showHidden
                  ? 'bg-[#261F12] border-[#D4AF37] text-[#F5C451]'
                  : 'bg-[#0D1117] border-[#242E3F] text-[#9AA5B4]'
              }`}
            >
              <div className="text-[10px] uppercase flex items-center gap-1">
                <Eye className="w-3 h-3" /> {t.filterSheet.hiddenNodesTitle}
              </div>
              <div className="text-xs font-semibold mt-0.5">
                {filters.showHidden ? t.filterSheet.showingHidden : t.filterSheet.hiddenExcluded}
              </div>
            </button>
          </div>

          {/* Link Color Legend */}
          <div className="p-3 rounded-xl bg-[#0C0F14] border border-[#222A36]">
            <h3 className="text-[11px] uppercase tracking-wider text-[#8B95A5] mb-2">
              {t.filterSheet.linkLegendTitle}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(LINK_TYPE_META) as LinkType[]).map((lt) => {
                const m = LINK_TYPE_META[lt];
                return (
                  <div key={lt} className="flex items-center gap-2 text-xs text-[#C6CDD7]">
                    <span
                      className="w-4 h-1 rounded-full shrink-0"
                      style={{ backgroundColor: m.color }}
                    />
                    <span className="truncate">{getLinkLabel(lt)}</span>
                  </div>
                );
              })}
              <div className="flex items-center gap-2 text-xs text-[#F5C451]">
                <span className="w-4 h-1 rounded-full shrink-0 bg-[#F5C451]" />
                <span>{t.filterSheet.aGameRouteLegend}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
