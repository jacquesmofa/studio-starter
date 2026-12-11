import PageHero from '../components/PageHero';
import { useLang, tr } from '../lib/i18n';
import site from '../content/site.json';

export default function Give() {
  const { t, lang } = useLang();
  const g = t.give;
  const any = site.give.url || site.give.etransfer;
  return (
    <>
      <PageHero kicker={g.hero.kicker} title={g.hero.title} intro={g.hero.intro} />
      <section className="wrap py-20">
        {!any && <p className="mb-10 text-lg text-muted">{g.none}</p>}
        <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
          {site.give.url && <div className="bg-paper p-8"><h2 className="font-display text-2xl text-ink">{g.online.title}</h2><a href={site.give.url} target="_blank" rel="noreferrer" className="btn mt-6">{g.online.button} <i className="ri-heart-line" aria-hidden="true" /></a></div>}
          {site.give.etransfer && <div className="bg-paper p-8"><h2 className="font-display text-2xl text-ink">{g.etransfer.title}</h2><p className="mt-3 text-muted">{g.etransfer.text}</p><p className="mt-1 break-all text-lg font-semibold text-ink">{site.give.etransfer}</p></div>}
          <div className="bg-paper p-8"><h2 className="font-display text-2xl text-ink">{g.person.title}</h2><p className="mt-3 text-muted">{g.person.text}</p></div>
        </div>
        {tr(site.give.note, lang) && <p className="mt-8 max-w-2xl text-sm text-muted">{tr(site.give.note, lang)}</p>}
      </section>
    </>
  );
}
