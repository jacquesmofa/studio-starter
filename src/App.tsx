import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Suspense, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { useReveal } from './lib/reveal';
import { usePageSeo } from './lib/seo';
import { LANGS, ROUTES, langOf, dictFor, type RouteKey } from './lib/i18n';
import { PAGES, NotFound } from './kit';

function Shell() {
  const { pathname, hash } = useLocation();
  const lang = langOf(pathname);
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  useEffect(() => {
    document.documentElement.lang = lang === 'fr' ? 'fr-CA' : 'en-CA';
  }, [lang]);
  usePageSeo();
  useReveal();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:font-semibold focus:text-paper">
        {dictFor(lang).meta.skip}
      </a>
      <Header />
      <main id="main" key={pathname} className="page-in">
        <Suspense fallback={<div className="min-h-[80vh]" />}>
          <Routes>
            {(Object.keys(ROUTES) as RouteKey[]).flatMap((k) => {
              const El = PAGES[k];
              return LANGS.map((l) => <Route key={`${k}-${l}`} path={ROUTES[k][l]} element={<El />} />);
            })}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={__BASE_PATH__}>
      <Shell />
    </BrowserRouter>
  );
}
