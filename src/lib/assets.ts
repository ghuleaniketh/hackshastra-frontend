/// <reference types="vite/client" />
import mediaUrlsData from '@/data/mediaUrls.json';

const cdnMediaMap = new Map<string, string>(Object.entries(mediaUrlsData.mediaMap || {}));
const cdnFilenameMap = new Map<string, string>(Object.entries(mediaUrlsData.filenameMap || {}));

const DEFAULT_R2_BASE = (mediaUrlsData as { r2BaseUrl?: string }).r2BaseUrl || 'https://pub-03ffb01251d54d2089469516634af410.r2.dev';
const CUSTOM_R2_BASE = (import.meta.env.VITE_R2_PUBLIC_URL || '').replace(/\/+$/, '');

function applyCdnBase(url: string): string {
  if (CUSTOM_R2_BASE && url.startsWith(DEFAULT_R2_BASE)) {
    return CUSTOM_R2_BASE + url.slice(DEFAULT_R2_BASE.length);
  }
  return url;
}

export function getImageUrl(path: string | undefined | null): string {
  if (!path) return applyCdnBase(cdnFilenameMap.get('logo.svg') || '/logo.svg');
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  // 1. Direct CDN lookup
  if (cdnMediaMap.has(path)) {
    return applyCdnBase(cdnMediaMap.get(path)!);
  }

  const filename = path.split('/').pop()?.toLowerCase();
  if (filename && cdnFilenameMap.has(filename)) {
    return applyCdnBase(cdnFilenameMap.get(filename)!);
  }

  return path;
}

