import { ExternalLink, X } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { ParsedYouTube } from '../utils/media';

interface MediaViewerModalProps {
  youtube: { title: string; parsed: ParsedYouTube } | null;
  image: { dataUrl: string; caption?: string } | null;
  onClose: () => void;
}

export function MediaViewerModal({ youtube, image, onClose }: MediaViewerModalProps) {
  const { t } = useI18n();
  if (!youtube && !image) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md p-3"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#131820] border border-[#2B3545] rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#222A36]">
          <span className="text-xs font-medium text-[#EDEBE6] truncate pr-3">
            {youtube ? youtube.title : image?.caption || t.mediaViewer.referenceImage}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            {youtube && (
              <a
                href={youtube.parsed.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-lg bg-[#D64545] text-white text-[11px] font-medium flex items-center gap-1"
              >
                <ExternalLink className="w-3 h-3" />
                {t.mediaViewer.openYouTube}
              </a>
            )}
            <button onClick={onClose} className="p-1 text-[#8B95A5] hover:text-[#EDEBE6]">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {youtube && (
          <div className="aspect-video w-full bg-black">
            <iframe
              src={youtube.parsed.embedUrl}
              title={youtube.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}

        {image && (
          <div className="bg-black flex items-center justify-center max-h-[80vh] overflow-auto">
            <img
              src={image.dataUrl}
              alt={image.caption || t.mediaViewer.referenceImage}
              className="max-w-full max-h-[80vh] object-contain"
            />
          </div>
        )}
      </div>
    </div>
  );
}
