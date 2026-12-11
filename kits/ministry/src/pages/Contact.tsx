import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import { useLang } from '../lib/i18n';
import { contact, mailHref, mapHref, telHref } from '../lib/contact';
import { ServiceTimes } from './ministry';

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  return (
    <>
      <PageHero kicker={c.hero.kicker} title={c.hero.title} intro={c.hero.intro}>
        <div className="mt-10 border-t border-line pt-6"><h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted">{c.times}</h2><ServiceTimes /></div>
      </PageHero>
      <section className="wrap grid gap-14 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-display text-3xl text-ink">{c.details}</h2>
          <ul className="mt-6 space-y-4 text-lg">
            {contact.address && <li><a className="link" href={mapHref()} target="_blank" rel="noreferrer"><i className="ri-map-pin-line mr-2" aria-hidden="true" />{contact.address}</a></li>}
            {contact.phone && <li><a className="link" href={telHref(contact.phone)}><i className="ri-phone-line mr-2" aria-hidden="true" />{contact.phone}</a></li>}
            {contact.email && <li><a className="link break-all" href={mailHref(contact.email)}><i className="ri-mail-line mr-2" aria-hidden="true" />{contact.email}</a></li>}
          </ul>
          {contact.hours && <><h3 className="mt-10 font-semibold text-ink">{c.hours}</h3><p className="mt-2 whitespace-pre-line text-muted">{contact.hours}</p></>}
        </div>
        <div className="rounded-card border border-line p-6 md:p-10">
          <h2 className="font-display text-3xl text-ink">{c.formTitle}</h2>
          <div className="mt-8"><ContactForm subject={c.formTitle} choices={c.topics} choiceLabel={c.topicLabel} /></div>
        </div>
      </section>
    </>
  );
}
