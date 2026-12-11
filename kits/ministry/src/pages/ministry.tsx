import { useState } from 'react';
import { useLang, tr } from '../lib/i18n';
import site from '../content/site.json';
import sermons from '../content/sermons.json';

export type Sermon = { title: string; speaker?: string; date: string; passage?: string; youtube?: string };
export const sermonList = (sermons as { items: Sermon[] }).items.slice().sort((a, b) => b.date.localeCompare(a.date));

/** YouTube link (watch, youtu.be, live, shorts) or a bare 11-character ID → the ID. */
export const youtubeId = (v = '') => (v.match(/(?:v=|youtu\.be\/|\/live\/|\/shorts\/|\/embed\/)([\w-]{11})/)?.[1] ?? (/^[\w-]{11}$/.test(v.trim()) ? v.trim() : ''));

/** Service times strip, from site.json. */
export function ServiceTimes({ dark = false }: { dark?: boolean }) {
  const { lang } = useLang();
  return (
    <ul className="flex flex-wrap gap-x-10 gap-y-3">
      {site.services.map((s) => (
        <li key={s.day.en + s.time} className="flex items-baseline gap-3">
          <span className={`font-display text-2xl ${dark ? 'text-paper' : 'text-ink'}`}>{tr(s.day, lang)} {s.time}</span>
          <span className={dark ? 'text-paper/70' : 'text-muted'}>{tr(s.label, lang)}</span>
        </li>
      ))}
    </ul>
  );
}

/** Sermon with a light YouTube player: only a picture until someone presses Play (fast, private). */
export function SermonCard({ s, big = false }: { s: Sermon; big?: boolean }) {
  const { t, lang } = useLang();
  const [play, setPlay] = useState(false);
  const id = youtubeId(s.youtube);
  const date = new Date(`${s.date}T12:00:00`).toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <article className={big ? 'grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]' : ''}>
      <div className="relative aspect-video overflow-hidden rounded-card bg-ink">
        {id && play ? (
          <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={s.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : id ? (
          <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0" aria-label={`${t.sermons.play}: ${s.title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-90" />
            <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-paper text-3xl text-brand transition-transform group-hover:scale-110"><i className="ri-play-fill" aria-hidden="true" /></span>
          </button>
        ) : (
          <div className="flex h-full items-center justify-center text-5xl text-paper/40"><i className="ri-mic-2-line" aria-hidden="true" /></div>
        )}
      </div>
      <div className={big ? '' : 'mt-4'}>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">{date}</p>
        <h3 className={`mt-2 font-display text-ink ${big ? 'text-4xl' : 'text-2xl'}`}>{s.title}</h3>
        <p className="mt-1 text-muted">{[s.speaker, s.passage].filter(Boolean).join(' · ')}</p>
        {id && <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer" className="link mt-3 inline-block text-sm">{t.sermons.watch}</a>}
      </div>
    </article>
  );
}
