/**
 * Picture addresses come from the content files (editable in the website editors).
 * This sizes them for the screen, whatever service they live on:
 *  - Photos in the repo: /media/<client>/name.webp + name-sm.webp (640 px) → two sizes
 *  - Editor uploads (/media/uploads/...): served as they are (shrink before uploading)
 *  - Cloudinary: resize + modern format + automatic quality
 *  - Pexels (temporary stock, listed in PLACEHOLDERS.md): its own resize options
 */
const BASE = __BASE_PATH__.replace(/\/$/, '');

export function photo(url: string | undefined, width = 1200, height?: number): string {
  if (!url) return '';
  if (/res\.cloudinary\.com/.test(url)) {
    const t = height ? `c_fill,g_auto,w_${width},h_${height}` : `c_limit,w_${width}`;
    return url.replace('/image/upload/', `/image/upload/${t},q_auto,f_auto/`);
  }
  if (/images\.pexels\.com/.test(url)) {
    const clean = url.split('?')[0];
    return `${clean}?auto=compress&cs=tinysrgb&w=${width}${height ? `&h=${height}&fit=crop` : ''}`;
  }
  if (url.startsWith('/')) return `${BASE}${url}`;
  return url;
}

/** srcset for responsive pictures. */
export function srcSet(url: string | undefined, widths = [480, 800, 1200, 1600], ratio?: number): string {
  if (url && /^\/media\/(?!uploads\/)[^/]+\/[^/]+\.webp$/.test(url)) return `${BASE}${url.replace(/\.webp$/, '-sm.webp')} 640w, ${BASE}${url} 1600w`;
  if (!url || !/res\.cloudinary\.com|images\.pexels\.com/.test(url)) return '';
  return widths.map((w) => `${photo(url, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`).join(', ');
}
