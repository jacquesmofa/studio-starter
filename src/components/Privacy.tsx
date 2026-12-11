import PageHero from './PageHero';
import { useLang } from '../lib/i18n';
import { contact, mailHref } from '../lib/contact';

/** Shared privacy page: text lives in i18n (privacy.*). */
export default function Privacy() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t.privacy.title} intro={t.privacy.intro} />
      <section className="wrap max-w-3xl space-y-5 py-16 text-lg text-ink/85">
        {t.privacy.paragraphs.map((p) => <p key={p}>{p}</p>)}
        {contact.email && <p><a className="link" href={mailHref(contact.email)}>{contact.email}</a></p>}
      </section>
    </>
  );
}
