import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import { useLang, tr } from '../lib/i18n';
import site from '../content/site.json';
import { categories } from './salon';

/** Booking: the salon's booking app (Setmore, Square, Fresha...) inside the page or as a button; otherwise a request form. */
export default function Book() {
  const { t, lang } = useLang();
  const b = t.book;
  const url = site.booking.url.trim();
  const wa = site.whatsapp.replace(/[^\d]/g, '');
  return (
    <>
      <PageHero kicker={b.hero.kicker} title={b.hero.title} intro={b.hero.intro} />
      <section className="wrap py-16">
        {url ? (
          <>
            {site.booking.embed && <iframe src={url} title={b.hero.title} className="h-[780px] w-full rounded-card border border-line bg-paper" loading="lazy" />}
            <a href={url} target="_blank" rel="noreferrer" className="btn mt-6">{b.open} <i className="ri-external-link-line" aria-hidden="true" /><span className="sr-only"> ({b.newTab})</span></a>
          </>
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <p className="text-lg text-muted">{b.none}</p>
            <div className="rounded-card border border-line p-6 md:p-10">
              <h2 className="font-display text-3xl text-ink">{b.formTitle}</h2>
              <div className="mt-8"><ContactForm subject={b.formTitle} choices={categories.flatMap((c) => c.items.map((s) => tr(s.name, lang) || s.name.en))} choiceLabel={b.service} extra={[{ name: 'preferred', label: b.date }]} /></div>
            </div>
          </div>
        )}
        {wa && <a href={`https://wa.me/${wa}?text=${encodeURIComponent(b.whatsappText)}`} target="_blank" rel="noreferrer" className="btn-ghost mt-8 text-ink"><i className="ri-whatsapp-line text-xl" aria-hidden="true" />{b.whatsapp}</a>}
      </section>
    </>
  );
}
