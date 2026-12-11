import { lazy, type ComponentType } from 'react';
import { ROUTES } from './routes';
import Home from './pages/Home';
import Privacy from './components/Privacy';
export { default as NotFound } from './components/NotFound';
export { ROUTES };

type Key = keyof typeof ROUTES;
/** Kit: Salon / beauty / personal services. */
export const NAV: Key[] = ['services', 'gallery', 'about', 'contact'];
export const CTA: Key | null = 'book';
export const PAGES: Record<Key, ComponentType> = {
  home: Home,
  services: lazy(() => import('./pages/Services')),
  book: lazy(() => import('./pages/Book')),
  gallery: lazy(() => import('./pages/GalleryPage')),
  about: lazy(() => import('./pages/About')),
  contact: lazy(() => import('./pages/Contact')),
  privacy: Privacy,
};
