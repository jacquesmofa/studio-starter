import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import { useLang } from '../lib/i18n';
import site from '../content/site.json';

export default function About() {
  const { t, to } = useLang();
  const a = t.about;
  return (
    <>
      <PageHero kicker={a.hero.kicker} title={a.hero.title} intro={a.hero.intro} />
      <section className="wrap grid items-start gap-14 py-20 lg:grid-cols-[0.9fr_1.1fr]">
        <figure>
          <Img src={site.owner.photo} alt={site.owner.name} ratio={1.25} width={800} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/5] w-full rounded-card object-cover" />
          <figcaption className="mt-3 font-display text-xl text-ink">{site.owner.name}</figcaption>
        </figure>
        <div>
          <h2 className="h2">{a.story.title}</h2>
          <div className="mt-6 space-y-5 text-lg text-ink/85">{a.story.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          <h3 className="mt-12 font-display text-2xl text-ink">{a.promises.title}</h3>
          <ul className="mt-5 space-y-3">{a.promises.items.map((p) => <li key={p} className="flex gap-3 text-ink/85"><i className="ri-check-line text-xl text-brand" aria-hidden="true" />{p}</li>)}</ul>
          <Link to={to('book')} className="btn mt-10">{t.nav.cta}</Link>
        </div>
      </section>
    </>
  );
}
