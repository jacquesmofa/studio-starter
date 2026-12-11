import { useState } from 'react';
import Img from './Img';
import Lightbox from './Lightbox';
import { useLang, tr } from '../lib/i18n';
import gallery from '../content/gallery.json';

type Photo = { src: string; alt: { en: string; fr?: string } };

/** Photo grid + full-screen viewer. Photos come from src/content/gallery.json (editable). */
export default function Gallery({ limit }: { limit?: number }) {
  const { lang, t } = useLang();
  const photos = ((gallery as { photos: Photo[] }).photos ?? []).slice(0, limit);
  const [open, setOpen] = useState<number | null>(null);
  const list = photos.map((p) => ({ src: p.src, alt: tr(p.alt, lang) }));
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {list.map((p, i) => (
          <li key={i} data-reveal>
            <button type="button" onClick={() => p.src && setOpen(i)} aria-label={`${t.gallery.open}: ${p.alt}`} className="block w-full overflow-hidden rounded-card">
              <Img src={p.src} alt={p.alt || ''} ratio={1} width={800} sizes="(min-width: 768px) 33vw, 50vw" className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox photos={list.filter((p) => p.src)} index={open} onClose={() => setOpen(null)} className="bg-ink/95" buttonClass="rounded-full bg-paper/10 text-paper hover:bg-paper/20" />}
    </>
  );
}
