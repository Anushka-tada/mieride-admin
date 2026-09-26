import { env } from '@/config/env';

/**
 * The URL of an uploaded file. The API returns paths on the shared public disk, such as
 * "driver/licence/abc.jpg"; this joins them to VITE_STORAGE_BASE_URL. Absolute, blob: and data: URLs
 * are returned unchanged, and an empty path gives undefined (so `<img src>` is simply omitted).
 */
export function storageUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined;
  if (/^(https?:|blob:|data:)/i.test(path)) return path;
  return `${env.VITE_STORAGE_BASE_URL}/${path.replace(/^\/+/, '')}`;
}
