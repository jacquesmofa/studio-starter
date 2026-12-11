import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import { useLang, tr } from '../lib/i18n';
import programs from '../content/programs.json';

export default function Programs() {
  const { t, to, lang } = useLang();
  return (
    <>
      <PageHero kicker={t.programs.hero.kicker} title={t.programs.hero.title} intro={t.programs.hero.intro} />
      <div className="wrap space-y-24 py-20">
        {programs.items.map((p, i) => (
          <section key={p.slug} id={p.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2">
            <Img src={p.image} alt={tr(p.imageAlt, lang) || ''} ratio={0.75} width={900} sizes="(min-width: 1024px) 50vw, 100vw" className={`aspect-[4/3] w-full rounded-card object-cover ${i % 2 ? 'lg:order-2' : ''}`} />
            <div data-reveal>
              <h2 className="h2">{tr(p.title, lang)}</h2>
              <p className="mt-5 text-lg text-muted">{tr(p.summary, lang)}</p>
              <ul className="mt-6 space-y-2">
                {p.points.map((x) => <li key={x.en} className="flex gap-3 text-ink/85"><i className="ri-check-line text-xl text-brand" aria-hidden="true" />{tr(x, lang)}</li>)}
              </ul>
              <Link to={to('contact')} className="btn mt-8">{t.programs.join}</Link>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
