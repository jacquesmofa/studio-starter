import { Link } from 'react-router-dom';
import { useLang, type RouteKey } from '../lib/i18n';
import { NAV } from '../kit';
import site from '../content/site.json';
import { contact, mailHref, mapHref, socials, telHref } from '../lib/contact';

export default function Footer() {
  const { t, to } = useLang();
  const nav = t.nav as Record<string, string>;
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="wrap grid gap-10 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl">{site.name}</p>
          <p className="mt-3 max-w-xs text-paper/70">{t.footer.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold uppercase tracking-widest text-paper/60">{t.footer.pages}</p>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {(['home', ...NAV] as RouteKey[]).map((k) => (
              <li key={k}><Link to={to(k)} className="text-paper/85 hover:text-paper">{nav[k]}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-paper/60">{t.footer.contact}</p>
          <ul className="mt-4 space-y-2 text-paper/85">
            {contact.phone && <li><a href={telHref(contact.phone)} className="hover:text-paper"><i className="ri-phone-line mr-2" aria-hidden="true" />{contact.phone}</a></li>}
            {contact.email && <li><a href={mailHref(contact.email)} className="break-all hover:text-paper"><i className="ri-mail-line mr-2" aria-hidden="true" />{contact.email}</a></li>}
            {contact.address && <li><a href={mapHref()} target="_blank" rel="noreferrer" className="hover:text-paper"><i className="ri-map-pin-line mr-2" aria-hidden="true" />{contact.address}</a></li>}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-5 flex gap-3">
              {socials.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/25 text-lg hover:border-paper"><i className={s.icon} aria-hidden="true" /></a></li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-paper/15">
        <div className="wrap flex flex-wrap justify-between gap-3 py-6 text-sm text-paper/60">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <Link to={to('privacy' as RouteKey)} className="hover:text-paper">{nav.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
