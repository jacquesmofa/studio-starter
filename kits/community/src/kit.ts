import { lazy, type ComponentType } from 'react';
import { ROUTES } from './routes';
import Home from './pages/Home';
import Privacy from './components/Privacy';
export { default as NotFound } from './components/NotFound';
export { ROUTES };

type Key = keyof typeof ROUTES;
/** Kit: Community / charity. Menu order, the header button, and which component draws each page. */
export const NAV: Key[] = ['about', 'programs', 'events', 'gallery', 'contact'];
export const CTA: Key | null = 'involved';
export const PAGES: Record<Key, ComponentType> = {
  home: Home,
  about: lazy(() => import('./pages/About')),
  programs: lazy(() => import('./pages/Programs')),
  events: lazy(() => import('./pages/Events')),
  gallery: lazy(() => import('./pages/GalleryPage')),
  involved: lazy(() => import('./pages/GetInvolved')),
  contact: lazy(() => import('./pages/Contact')),
  privacy: Privacy,
};
