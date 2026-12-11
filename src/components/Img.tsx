import { photo, srcSet } from '../lib/photo';

/**
 * Responsive picture from the content files. Lazy unless it is the first thing on screen.
 * An empty address shows a quiet stand-in block (template only: list it in PLACEHOLDERS.md).
 */
export default function Img({ src, alt, className = '', width = 1200, ratio, sizes = '100vw', priority = false }: { src?: string; alt: string; className?: string; width?: number; ratio?: number; sizes?: string; priority?: boolean }) {
  if (!src)
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-soft text-4xl text-muted ${className}`}>
        <i className="ri-image-line" aria-hidden="true" />
      </div>
    );
  return (
    <img
      src={photo(src, width, ratio ? Math.round(width * ratio) : undefined)}
      srcSet={srcSet(src, [480, 800, 1200, 1600], ratio) || undefined}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? { fetchpriority: 'high' } : {})}
      className={className}
    />
  );
}
