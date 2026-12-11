import { useLocation } from 'react-router-dom';
import site from '../content/site.json';
import en from '../content/i18n/en.json';
import fr from '../content/i18n/fr.json';
import { ROUTES } from '../routes';

/**
 * One or two languages. English is the main language (no prefix); French lives under /fr.
 * Turn French on: site.json → "languages": ["en", "fr"], translate src/content/i18n/fr.json,
 * and add the French pages to seo.json (see DEVELOPMENT.md).
 * For a French-first site, swap the two columns in src/kit.ts ROUTES.
 */
export type Lang = 'en' | 'fr';
export type Dict = typeof en;
export { ROUTES };
export type RouteKey = keyof typeof ROUTES;

export const LANGS: Lang[] = ((site as { languages?: Lang[] }).languages ?? ['en']).filter((l) => l === 'en' || l === 'fr');
export const MAIN: Lang = LANGS[0] ?? 'en';
const DICTS: Record<Lang, Dict> = { en, fr: fr as Dict };

export const langOf = (pathname: string): Lang => {
  const second = LANGS.find((l) => l !== MAIN);
  if (second && new RegExp(`^/${second}(/|$)`).test(pathname)) return second;
  return MAIN;
};
export const dictFor = (lang: Lang) => DICTS[lang];

export function useLang() {
  const { pathname } = useLocation();
  const lang = langOf(pathname);
  const t = DICTS[lang];
  const to = (key: RouteKey) => ROUTES[key][lang];
  const other = LANGS.find((l) => l !== lang);
  const clean = pathname.replace(/\/+$/, '') || '/';
  const key = (Object.keys(ROUTES) as RouteKey[]).find((k) => ROUTES[k][lang] === clean);
  const switchTo = other ? (key ? ROUTES[key][other] : ROUTES.home[other]) : undefined;
  return { lang, t, to, other, switchTo };
}

/** Pick the right language from a { en, fr } field (falls back to English). */
export const tr = <T,>(v: { en: T; fr?: T } | undefined, lang: Lang): T | undefined => (v ? (v[lang] ?? v.en) : undefined);
