import PageHero from '../components/PageHero';
import { useLang } from '../lib/i18n';
import { SermonCard, sermonList } from './ministry';

export default function Sermons() {
  const { t } = useLang();
  return (
    <>
      <PageHero kicker={t.sermons.hero.kicker} title={t.sermons.hero.title} intro={t.sermons.hero.intro} />
      <section className="wrap py-20">
        {sermonList.length ? (
          <ul className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">{sermonList.map((s, i) => <li key={s.date + i} data-reveal><SermonCard s={s} /></li>)}</ul>
        ) : (
          <p className="text-lg text-muted">{t.sermons.none}</p>
        )}
      </section>
    </>
  );
}
