import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import { useLang, tr } from '../lib/i18n';
import ministries from '../content/ministries.json';

export default function Ministries() {
  const { t, to, lang } = useLang();
  const m = t.ministries;
  return (
    <>
      <PageHero kicker={m.hero.kicker} title={m.hero.title} intro={m.hero.intro} />
      <ul className="wrap grid gap-12 py-20 md:grid-cols-2">
        {ministries.items.map((x) => (
          <li key={x.title.en} data-reveal>
            <Img src={x.image} alt={tr(x.imageAlt, lang) || ''} ratio={0.6} width={900} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[5/3] w-full rounded-card object-cover" />
            <h2 className="mt-5 font-display text-3xl text-ink">{tr(x.title, lang)}</h2>
            <p className="mt-2 text-lg text-muted">{tr(x.text, lang)}</p>
            {x.leader && <p className="mt-2 text-sm font-semibold text-brand">{m.leader} {x.leader}</p>}
          </li>
        ))}
      </ul>
      <div className="wrap"><Link to={to('contact')} className="btn">{m.join}</Link></div>
    </>
  );
}
