import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLang, type RouteKey } from '../lib/i18n';
import { NAV, CTA } from '../kit';
import site from '../content/site.json';
import { photo } from '../lib/photo';

/** Studio phone-menu standard: the panel is a sibling of the header (never inside a blurred/transformed parent). */
export default function Header() {
  const { t, to, switchTo, other } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const nav = t.nav as Record<string, string>;
  const logo = (site as { logo?: string }).logo;
  const solid = scrolled || open;
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${solid ? 'bg-paper shadow-[0_8px_24px_-18px_rgb(0_0_0/.35)]' : 'bg-paper/0'}`}>
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <Link to={to('home')} className="flex items-center gap-3 font-display text-xl font-semibold text-ink">
            {logo ? <img src={photo(logo, 240)} alt={site.name} className="h-10 w-auto" /> : site.name}
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {NAV.map((k) => (
              <NavLink key={k} to={to(k)} className="py-2 text-[0.95rem] font-medium text-ink/75 transition-colors hover:text-brand aria-[current=page]:text-brand">
                {nav[k]}
              </NavLink>
            ))}
            {switchTo && other && (
              <Link to={switchTo} hrefLang={other} lang={other} aria-label={t.meta.switchAria} className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-xs font-bold uppercase text-ink hover:border-brand">
                {other}
              </Link>
            )}
            {CTA && <Link to={to(CTA)} className="btn !min-h-[44px] !px-6 text-sm">{nav.cta}</Link>}
          </nav>
          <div className="flex items-center gap-2 lg:hidden">
            {switchTo && other && (
              <Link to={switchTo} hrefLang={other} lang={other} aria-label={t.meta.switchAria} className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-xs font-bold uppercase text-ink">{other}</Link>
            )}
            <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-2xl text-paper" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t.meta.closeMenu : t.meta.openMenu} onClick={() => setOpen((v) => !v)}>
              <i className={open ? 'ri-close-line' : 'ri-menu-3-line'} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-paper lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-6">
          {(['home', ...NAV] as RouteKey[]).map((k) => (
            <NavLink key={k} to={to(k)} end className="border-b border-line py-4 font-display text-2xl text-ink aria-[current=page]:text-brand">
              {nav[k]}
            </NavLink>
          ))}
          {CTA && <Link to={to(CTA)} className="btn mt-8">{nav.cta}</Link>}
        </nav>
      </div>
    </>
  );
}
