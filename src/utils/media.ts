export interface ParsedYouTube {
  videoId: string;
  startSeconds?: number;
  embedUrl: string;
  watchUrl: string;
  thumbnailUrl: string;
}

function parseTimestamp(raw: string | null): number | undefined {
  if (!raw) return undefined;
  if (/^\d+$/.test(raw)) return parseInt(raw, 10);
  const match = raw.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/i);
  if (!match) return undefined;
  const h = parseInt(match[1] ?? '0', 10);
  const m = parseInt(match[2] ?? '0', 10);
  const s = parseInt(match[3] ?? '0', 10);
  const total = h * 3600 + m * 60 + s;
  return total > 0 ? total : undefined;
}

export function parseYouTubeUrl(urlString: string, explicitStart?: number): ParsedYouTube | null {
  try {
    const url = new URL(urlString.trim());
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    let videoId = '';

    if (host === 'youtu.be') {
      videoId = url.pathname.split('/').filter(Boolean)[0] ?? '';
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (url.pathname === '/watch') {
        videoId = url.searchParams.get('v') ?? '';
      } else if (url.pathname.startsWith('/shorts/')) {
        videoId = url.pathname.split('/')[2] ?? '';
      } else if (url.pathname.startsWith('/embed/')) {
        videoId = url.pathname.split('/')[2] ?? '';
      } else if (url.pathname.startsWith('/live/')) {
        videoId = url.pathname.split('/')[2] ?? '';
      }
    }

    if (!videoId || !/^[a-zA-Z0-9_-]{6,15}$/.test(videoId)) return null;

    const startSeconds =
      explicitStart ?? parseTimestamp(url.searchParams.get('t') ?? url.searchParams.get('start'));
    const startParam = startSeconds ? `?start=${startSeconds}&autoplay=1&rel=0` : '?autoplay=1&rel=0';
    const watchParam = startSeconds ? `&t=${startSeconds}s` : '';

    return {
      videoId,
      startSeconds,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}${startParam}`,
      watchUrl: `https://www.youtube.com/watch?v=${videoId}${watchParam}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    };
  } catch {
    return null;
  }
}

export async function compressImageFile(
  file: File,
  maxDimension = 1080,
  quality = 0.78,
): Promise<{ dataUrl: string; mimeType: string }> {
  const imageUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode image file.'));
      el.src = imageUrl;
    });

    let { width, height } = img;
    if (width > maxDimension || height > maxDimension) {
      const ratio = Math.min(maxDimension / width, maxDimension / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas context unavailable.');
    ctx.drawImage(img, 0, 0, width, height);

    const mimeType = 'image/jpeg';
    const dataUrl = canvas.toDataURL(mimeType, quality);
    return { dataUrl, mimeType };
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

export function downloadJsonFile(filename: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function shareOrDownloadJson(filename: string, title: string, data: unknown): Promise<'shared' | 'downloaded'> {
  const json = JSON.stringify(data, null, 2);
  const file = new File([json], filename, { type: 'application/json' });

  if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title,
        text: `MATGRAPH BJJ system export: ${title}`,
        files: [file],
      });
      return 'shared';
    } catch {
      // User cancelled or share failed; fall back to download
    }
  }

  downloadJsonFile(filename, data);
  return 'downloaded';
}
