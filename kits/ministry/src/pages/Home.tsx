import { Link } from 'react-router-dom';
import Img from '../components/Img';
import Gallery from '../components/Gallery';
import EventList, { type EventItem } from '../components/EventList';
import { useLang, tr } from '../lib/i18n';
import site from '../content/site.json';
import ministries from '../content/ministries.json';
import events from '../content/events.json';
import { ServiceTimes, SermonCard, sermonList } from './ministry';

export default function Home() {
  const { t, to, lang } = useLang();
  const h = t.home;
  return (
    <>
      <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-ink pb-16 pt-32">
        {site.heroImage && <Img src={site.heroImage} alt={h.hero.imageAlt} priority className="absolute inset-0 h-full w-full object-cover opacity-45" />}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" aria-hidden="true" />
        <div className="wrap relative">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">{h.hero.kicker}</p>
          <h1 className="mt-4 max-w-4xl font-display text-[2.7rem] leading-[1.05] text-paper md:text-7xl">{h.hero.title}</h1>
          <p className="mt-6 max-w-xl text-lg text-paper/80">{h.hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to={to('contact')} className="btn !bg-accent !text-ink">{h.hero.primary}</Link>
            <Link to={to('sermons')} className="btn-ghost text-paper">{h.hero.secondary}</Link>
          </div>
        </div>
      </section>
      <section className="bg-brand py-7 text-paper">
        <div className="wrap flex flex-wrap items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3"><h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">{h.times}</h2><ServiceTimes dark /></div>
          {site.livestream && <a href={site.livestream} target="_blank" rel="noreferrer" className="btn-ghost text-paper"><i className="ri-live-line" aria-hidden="true" />{h.live}</a>}
        </div>
      </section>

      {sermonList[0] && (
        <section className="wrap py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div><p className="kicker">{h.sermon.kicker}</p><h2 className="h2 mt-3">{h.sermon.title}</h2></div>
            <Link to={to('sermons')} className="link">{h.sermon.all}</Link>
          </div>
          <SermonCard s={sermonList[0]} big />
        </section>
      )}

      <section className="bg-soft py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div><p className="kicker">{h.newHere.kicker}</p><h2 className="h2 mt-3">{h.newHere.title}</h2><Link to={to('contact')} className="btn mt-8">{h.newHere.button}</Link></div>
          <dl className="divide-y divide-line border-y border-line">
            {h.newHere.items.map((i) => (
              <div key={i.title} data-reveal className="grid gap-2 py-6 sm:grid-cols-[1fr_1.4fr]"><dt className="font-display text-2xl text-ink">{i.title}</dt><dd className="text-lg text-muted">{i.text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="kicker">{h.ministries.kicker}</p><h2 className="h2 mt-3">{h.ministries.title}</h2></div>
          <Link to={to('ministries')} className="link">{h.ministries.all}</Link>
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {ministries.items.map((m) => (
            <li key={m.title.en} className="bg-paper p-8"><h3 className="font-display text-2xl text-ink">{tr(m.title, lang)}</h3><p className="mt-2 text-muted">{tr(m.text, lang)}</p></li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="kicker">{h.events.kicker}</p><h2 className="h2 mt-3">{h.events.title}</h2></div>
          <Link to={to('events')} className="link">{h.events.all}</Link>
        </div>
        <div className="mt-10"><EventList items={events.items as EventItem[]} limit={3} empty={t.events.none} more={t.events.details} /></div>
      </section>

      <section className="wrap pb-24">
        <p className="kicker">{h.gallery.kicker}</p><h2 className="h2 mt-3">{h.gallery.title}</h2>
        <div className="mt-10"><Gallery limit={6} /></div>
      </section>

      <section className="-mb-24 bg-ink py-20 text-paper">
        <div className="wrap flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-2xl"><h2 className="font-display text-3xl md:text-5xl">{h.give.title}</h2><p className="mt-4 text-lg text-paper/75">{h.give.text}</p></div>
          <Link to={to('give')} className="btn !bg-accent !text-ink">{h.give.button}</Link>
        </div>
      </section>
    </>
  );
}
