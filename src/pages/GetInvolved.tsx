import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import { useLang } from '../lib/i18n';
import site from '../content/site.json';

export default function GetInvolved() {
  const { t } = useLang();
  const v = t.involved;
  return (
    <>
      <PageHero kicker={v.hero.kicker} title={v.hero.title} intro={v.hero.intro} />
      <section className="wrap grid gap-14 py-20 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-12">
          <div><h2 className="h2">{v.volunteer.title}</h2><p className="mt-3 text-lg text-muted">{v.volunteer.text}</p></div>
          {(site.donate.url || site.donate.etransfer) && (
            <div className="rounded-card bg-soft p-8">
              <h2 className="font-display text-3xl font-semibold text-ink">{v.donate.title}</h2>
              <p className="mt-3 text-muted">{v.donate.text}</p>
              {site.donate.url && <a href={site.donate.url} target="_blank" rel="noreferrer" className="btn mt-6">{v.donate.button} <i className="ri-heart-line" aria-hidden="true" /></a>}
              {site.donate.etransfer && <p className="mt-5 text-ink">{v.donate.etransfer} <strong className="break-all">{site.donate.etransfer}</strong></p>}
            </div>
          )}
          <div><h2 className="font-display text-3xl font-semibold text-ink">{v.partner.title}</h2><p className="mt-3 text-muted">{v.partner.text}</p></div>
        </div>
        <div className="rounded-card border border-line p-6 md:p-10">
          <h2 className="font-display text-3xl font-semibold text-ink">{v.formTitle}</h2>
          <div className="mt-8"><ContactForm subject={v.formTitle} extra={[{ name: 'availability', label: v.availability }]} /></div>
        </div>
      </section>
    </>
  );
}
