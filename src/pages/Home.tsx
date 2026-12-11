import { Link } from 'react-router-dom';
import Img from '../components/Img';
import Gallery from '../components/Gallery';
import EventList, { type EventItem } from '../components/EventList';
import { useLang, tr } from '../lib/i18n';
import site from '../content/site.json';
import programs from '../content/programs.json';
import events from '../content/events.json';

export default function Home() {
  const { t, to, lang } = useLang();
  const h = t.home;
  const impact = site.impact.filter((i) => i.value);
  return (
    <>
      <section className="pt-28 md:pt-36">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="kicker">{h.hero.kicker}</p>
            <h1 className="mt-4 font-display text-[2.6rem] font-semibold leading-[1.05] text-ink md:text-7xl">{h.hero.title}</h1>
            <p className="mt-6 max-w-xl text-lg text-muted">{h.hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to={to('programs')} className="btn">{h.hero.primary}</Link>
              <Link to={to('involved')} className="btn-ghost text-ink hover:text-brand">{h.hero.secondary}</Link>
            </div>
          </div>
          <Img src={site.heroImage} alt={h.hero.imageAlt} priority className="aspect-[4/5] w-full rounded-card object-cover" />
        </div>
        {impact.length > 0 && (
          <dl className="wrap mt-16 grid gap-6 border-t border-line pt-10 sm:grid-cols-3">
            {impact.map((i) => (
              <div key={i.label.en}><dt className="sr-only">{tr(i.label, lang)}</dt><dd className="font-display text-5xl font-semibold text-brand">{i.value}</dd><dd className="mt-1 text-muted">{tr(i.label, lang)}</dd></div>
            ))}
          </dl>
        )}
      </section>

      <section className="wrap py-24">
        <p className="kicker">{h.programs.kicker}</p>
        <h2 className="h2 mt-3 max-w-2xl">{h.programs.title}</h2>
        <ol className="mt-12 divide-y divide-line border-y border-line">
          {programs.items.map((p, n) => (
            <li key={p.slug} data-reveal>
              <Link to={`${to('programs')}#${p.slug}`} className="group grid gap-3 py-8 md:grid-cols-[80px_1fr_1.3fr_40px] md:items-center">
                <span className="font-display text-xl text-muted">{String(n + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-2xl font-semibold text-ink group-hover:text-brand md:text-3xl">{tr(p.title, lang)}</h3>
                <p className="text-muted">{tr(p.summary, lang)}</p>
                <i className="ri-arrow-right-line text-2xl text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-soft py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="kicker">{h.involved.kicker}</p>
            <h2 className="h2 mt-3">{h.involved.title}</h2>
            <Link to={to('involved')} className="btn mt-8">{h.involved.button}</Link>
          </div>
          <ul className="space-y-8">
            {h.involved.items.map((i) => (
              <li key={i.title} data-reveal className="border-l-4 border-accent pl-6">
                <h3 className="font-display text-2xl font-semibold text-ink">{i.title}</h3>
                <p className="mt-2 text-lg text-muted">{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="kicker">{h.events.kicker}</p><h2 className="h2 mt-3">{h.events.title}</h2></div>
          <Link to={to('events')} className="link">{h.events.all}</Link>
        </div>
        <div className="mt-10"><EventList items={events.items as EventItem[]} limit={3} empty={t.events.none} more={t.events.details} /></div>
      </section>

      <section className="wrap pb-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="kicker">{h.gallery.kicker}</p><h2 className="h2 mt-3">{h.gallery.title}</h2></div>
          <Link to={to('gallery')} className="link">{h.gallery.all}</Link>
        </div>
        <div className="mt-10"><Gallery limit={6} /></div>
      </section>

      <section className="wrap pt-16">
        <div className="rounded-card bg-brand px-8 py-14 text-brand-ink md:px-14">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">{h.band.title}</h2>
          <p className="mt-3 max-w-xl text-lg opacity-90">{h.band.text}</p>
          <Link to={to('contact')} className="btn-ghost mt-8">{h.band.button}</Link>
        </div>
      </section>
    </>
  );
}
