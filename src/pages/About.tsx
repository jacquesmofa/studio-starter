import PageHero from '../components/PageHero';
import Img from '../components/Img';
import { useLang, tr } from '../lib/i18n';
import team from '../content/team.json';

export default function About() {
  const { t, lang } = useLang();
  const a = t.about;
  return (
    <>
      <PageHero kicker={a.hero.kicker} title={a.hero.title} intro={a.hero.intro} />
      <section className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="h2">{a.story.title}</h2>
          <div className="mt-6 space-y-5 text-lg text-ink/85">{a.story.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
        <div className="self-start rounded-card border-l-4 border-brand bg-soft p-8">
          <h2 className="kicker">{a.mission.title}</h2>
          <p className="mt-4 font-display text-3xl leading-snug text-ink">{a.mission.text}</p>
        </div>
      </section>
      <section className="bg-soft py-20">
        <div className="wrap">
          <h2 className="h2">{a.values.title}</h2>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">
            {a.values.items.map((v) => (
              <div key={v.title} data-reveal><dt className="font-display text-2xl font-semibold text-ink">{v.title}</dt><dd className="mt-2 text-muted">{v.text}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <section className="wrap py-20">
        <h2 className="h2">{a.team.title}</h2>
        <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {team.people.map((p, i) => (
            <li key={i} data-reveal>
              <Img src={p.photo} alt={p.name} ratio={1.2} width={600} sizes="(min-width: 1024px) 33vw, 50vw" className="aspect-[5/6] w-full rounded-card object-cover" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink">{p.name}</h3>
              <p className="font-semibold text-brand">{tr(p.role, lang)}</p>
              <p className="mt-2 text-muted">{tr(p.bio, lang)}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
