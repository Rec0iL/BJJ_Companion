import { X } from 'lucide-react';
import { LINK_TYPE_META } from '../constants/taxonomy';
import { useI18n } from '../i18n/I18nContext';
import { LinkType, NodeShape, NodeTypeConfig } from '../types/graph';

interface LegendOverlayProps {
  open: boolean;
  allTypes: NodeTypeConfig[];
  disabledTypes: string[];
  onToggleType: (typeId: string) => void;
  onClose: () => void;
}

function ShapeGlyph({ shape, color }: { shape: NodeShape; color: string }) {
  switch (shape) {
    case 'dodecahedron':
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0">
          <polygon points="10,2 17,6 17,14 10,18 3,14 3,6" fill={color} />
        </svg>
      );
    case 'icosahedron':
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0">
          <polygon points="10,1.5 18,7.5 15,17.5 5,17.5 2,7.5" fill={color} />
        </svg>
      );
    case 'octahedron':
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0">
          <polygon points="10,1.5 18,10 10,18.5 2,10" fill={color} />
        </svg>
      );
    case 'box':
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0">
          <rect x="3.5" y="3.5" width="13" height="13" rx="2" fill={color} />
        </svg>
      );
    case 'cone':
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0">
          <polygon points="10,2 18,17 2,17" fill={color} />
        </svg>
      );
    case 'tetrahedron':
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0">
          <polygon points="2,4 18,4 10,18" fill={color} />
        </svg>
      );
    case 'torus':
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0">
          <circle cx="10" cy="10" r="6.5" fill="none" stroke={color} strokeWidth="3.5" />
        </svg>
      );
    case 'sphere':
    default:
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0">
          <circle cx="10" cy="10" r="7" fill={color} />
        </svg>
      );
  }
}

export function LegendOverlay({
  open,
  allTypes,
  disabledTypes,
  onToggleType,
  onClose,
}: LegendOverlayProps) {
  const { t, getTypeLabel, getTypeDescription, getLinkShortLabel } = useI18n();

  if (!open) return null;

  return (
    <div className="fixed left-3 right-3 sm:right-auto sm:w-80 bottom-20 z-30 max-h-[60vh] flex flex-col bg-[#131820]/94 backdrop-blur-xl border border-[#2A3446] rounded-2xl shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[#222A36]">
        <div>
          <h3 className="text-xs font-semibold text-[#EDEBE6]">{t.legendCard.title}</h3>
          <p className="text-[10px] text-[#8B95A5]">{t.legendCard.subtitle}</p>
        </div>
        <button
          onClick={onClose}
          className="p-1 text-[#8B95A5] hover:text-[#EDEBE6]"
          aria-label={t.search.close}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto tactical-scroll p-2.5 space-y-1.5">
        {allTypes.map((nt) => {
          const enabled = !disabledTypes.includes(nt.id);
          return (
            <button
              key={nt.id}
              onClick={() => onToggleType(nt.id)}
              className={`w-full text-left p-2 rounded-xl border transition flex items-start gap-2.5 ${
                enabled
                  ? 'bg-[#0E1218]/90 border-[#222B3A] hover:border-[#344259]'
                  : 'bg-[#0A0D12]/60 border-[#1A202B] opacity-45'
              }`}
            >
              <div className="mt-0.5">
                <ShapeGlyph shape={nt.shape} color={nt.color} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#EDEBE6] truncate">
                    {getTypeLabel(nt, nt.id)}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      enabled ? 'bg-[#4EA874]' : 'bg-[#3C4657]'
                    }`}
                  />
                </div>
                <p className="text-[11px] text-[#8B95A5] leading-snug mt-0.5">
                  {getTypeDescription(nt, nt.id)}
                </p>
              </div>
            </button>
          );
        })}

        {/* A-Game Gold Ring Explanation */}
        <div className="p-2 rounded-xl bg-[#1A170D]/80 border border-[#D4AF37]/40 flex items-start gap-2.5">
          <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0 mt-0.5">
            <circle cx="10" cy="10" r="7" fill="none" stroke="#D4AF37" strokeWidth="2.5" />
            <circle cx="10" cy="10" r="3" fill="#EDEBE6" />
          </svg>
          <div>
            <div className="text-xs font-semibold text-[#F5C451]">{t.legendCard.aGameRingTitle}</div>
            <p className="text-[11px] text-[#C8BE9C] leading-snug mt-0.5">
              {t.legendCard.aGameRingDesc}
            </p>
          </div>
        </div>

        {/* Link Flow Colors */}
        <div className="p-2.5 rounded-xl bg-[#0C0F14]/90 border border-[#1E2634]">
          <div className="text-[10px] uppercase tracking-wider text-[#8B95A5] mb-1.5">
            {t.legendCard.linksTitle}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {(Object.keys(LINK_TYPE_META) as LinkType[]).map((lt) => (
              <span key={lt} className="inline-flex items-center gap-1.5 text-[11px] text-[#C6CDD7]">
                <span
                  className="w-3 h-1 rounded-full"
                  style={{ backgroundColor: LINK_TYPE_META[lt].color }}
                />
                {getLinkShortLabel(lt)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
