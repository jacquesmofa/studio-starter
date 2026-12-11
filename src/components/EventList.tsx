import { useLang, tr } from '../lib/i18n';

export type EventItem = { date: string; time?: string; title: { en: string; fr?: string }; place?: string; description?: { en: string; fr?: string }; link?: string };

/** Upcoming events only (past dates hide themselves), soonest first. Items come from the page's content file. */
export default function EventList({ items, limit, empty, more }: { items: EventItem[]; limit?: number; empty: string; more: string }) {
  const { lang } = useLang();
  const today = new Date().toISOString().slice(0, 10);
  const list = items.filter((e) => e.date && e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, limit);
  if (!list.length) return <p className="text-lg text-muted">{empty}</p>;
  const locale = lang === 'fr' ? 'fr-CA' : 'en-CA';
  return (
    <ul className="divide-y divide-line border-y border-line">
      {list.map((e) => {
        const d = new Date(`${e.date}T12:00:00`);
        return (
          <li key={e.date + e.title.en} data-reveal className="grid gap-4 py-7 md:grid-cols-[140px_1fr_auto] md:items-center">
            <p className="flex items-baseline gap-2 md:block">
              <span className="font-display text-4xl text-ink">{d.toLocaleDateString(locale, { day: 'numeric' })}</span>{' '}
              <span className="text-sm font-semibold uppercase tracking-widest text-brand">{d.toLocaleDateString(locale, { month: 'short', year: 'numeric' })}</span>
            </p>
            <div>
              <h3 className="font-display text-2xl text-ink">{tr(e.title, lang)}</h3>
              <p className="mt-1 text-muted">{[d.toLocaleDateString(locale, { weekday: 'long' }), e.time, e.place].filter(Boolean).join(' · ')}</p>
              {e.description && <p className="mt-2 text-ink/80">{tr(e.description, lang)}</p>}
            </div>
            {e.link && <a href={e.link} target="_blank" rel="noreferrer" className="btn-ghost text-brand">{more} <i className="ri-arrow-right-up-line" aria-hidden="true" /></a>}
          </li>
        );
      })}
    </ul>
  );
}
