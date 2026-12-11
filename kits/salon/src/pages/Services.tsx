import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useLang, tr } from '../lib/i18n';
import { categories, duration, money } from './salon';

export default function Services() {
  const { t, to, lang } = useLang();
  return (
    <>
      <PageHero kicker={t.services.hero.kicker} title={t.services.hero.title} intro={t.services.hero.intro}>
        <nav aria-label={t.services.hero.title} className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => <a key={c.slug} href={`#${c.slug}`} className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink hover:border-brand">{tr(c.name, lang)}</a>)}
        </nav>
      </PageHero>
      <div className="wrap max-w-4xl space-y-20 py-20">
        {categories.map((c) => (
          <section key={c.slug} id={c.slug} className="scroll-mt-28">
            <h2 className="h2">{tr(c.name, lang)}</h2>
            <ul className="mt-8">
              {c.items.map((s) => (
                <li key={s.name.en} data-reveal className="border-b border-line py-6">
                  <div className="flex items-baseline gap-4">
                    <h3 className="font-display text-2xl text-ink">{tr(s.name, lang)}</h3>
                    <span className="flex-1 border-b border-dotted border-line" aria-hidden="true" />
                    <span className="whitespace-nowrap font-semibold text-brand">{s.price ? `${s.from ? `${t.units.from} ` : ''}${money(s.price, lang)}` : t.units.quote}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-muted">{s.minutes ? `${duration(s.minutes, lang)} · ` : ''}{tr(s.description, lang)}</p>
                    <Link to={to('book')} className="text-sm font-semibold text-brand hover:underline">{t.services.book} →</Link>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
