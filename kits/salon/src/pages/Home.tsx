import { Link } from 'react-router-dom';
import Img from '../components/Img';
import Gallery from '../components/Gallery';
import { useLang, tr } from '../lib/i18n';
import { contact, mapHref } from '../lib/contact';
import site from '../content/site.json';
import { categories, duration, money } from './salon';

export default function Home() {
  const { t, to, lang } = useLang();
  const h = t.home;
  const favourites = categories.flatMap((c) => c.items).filter((s) => s.price).slice(0, 4);
  return (
    <>
      <section className="pt-24 md:pt-28">
        <div className="wrap grid items-end gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div className="pb-4 lg:pb-16">
            <p className="kicker">{h.hero.kicker}</p>
            <h1 className="mt-5 font-display text-[2.8rem] leading-[1.02] text-ink md:text-[5.2rem]">{h.hero.title}</h1>
            <p className="mt-6 max-w-lg text-lg text-muted">{h.hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to={to('book')} className="btn">{h.hero.primary}</Link>
              <Link to={to('services')} className="btn-ghost text-ink hover:text-brand">{h.hero.secondary}</Link>
            </div>
          </div>
          <Img src={site.heroImage} alt={h.hero.imageAlt} priority className="aspect-[3/4] w-full rounded-card object-cover" />
        </div>
      </section>

      <section className="wrap grid gap-12 py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="kicker">{h.menu.kicker}</p>
          <h2 className="h2 mt-3">{h.menu.title}</h2>
          <Link to={to('services')} className="link mt-6 inline-block">{h.menu.all}</Link>
        </div>
        <ul>
          {favourites.map((s) => (
            <li key={s.name.en} data-reveal className="flex items-baseline gap-4 border-b border-line py-5">
              <span className="font-display text-2xl text-ink">{tr(s.name, lang)}</span>
              <span className="flex-1 border-b border-dotted border-line" aria-hidden="true" />
              {s.minutes && <span className="hidden text-sm text-muted sm:inline">{duration(s.minutes, lang)}</span>}
              <span className="font-semibold text-brand">{s.from ? `${t.units.from} ` : ''}{money(s.price!, lang)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-soft py-24">
        <div className="wrap">
          <p className="kicker">{h.steps.kicker}</p>
          <h2 className="h2 mt-3">{h.steps.title}</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {h.steps.items.map((s, i) => (
              <li key={s.title} data-reveal>
                <span className="font-display text-6xl text-accent">{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl text-ink">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <Link to={to('book')} className="btn mt-12">{h.hero.primary}</Link>
        </div>
      </section>

      <section className="wrap py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="kicker">{h.gallery.kicker}</p><h2 className="h2 mt-3">{h.gallery.title}</h2></div>
          <Link to={to('gallery')} className="link">{h.gallery.all}</Link>
        </div>
        <div className="mt-10"><Gallery limit={6} /></div>
      </section>

      <section className="wrap">
        <div className="grid gap-10 border-t border-line pt-16 md:grid-cols-2">
          <div><p className="kicker">{h.visit.kicker}</p><h2 className="h2 mt-3">{h.visit.title}</h2>
            {contact.address && <><p className="mt-6 text-lg text-ink">{contact.address}</p><a href={mapHref()} target="_blank" rel="noreferrer" className="link mt-3 inline-block">{h.visit.directions}</a></>}
          </div>
          {contact.hours && <div><h3 className="font-semibold uppercase tracking-widest text-muted">{h.visit.hours}</h3><p className="mt-4 whitespace-pre-line font-display text-2xl leading-relaxed text-ink">{contact.hours}</p></div>}
        </div>
      </section>
    </>
  );
}
