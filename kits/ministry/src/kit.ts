import { lazy, type ComponentType } from 'react';
import { ROUTES } from './routes';
import Home from './pages/Home';
import Privacy from './components/Privacy';
export { default as NotFound } from './components/NotFound';
export { ROUTES };

type Key = keyof typeof ROUTES;
/** Kit: Church / ministry. */
export const NAV: Key[] = ['about', 'sermons', 'ministries', 'events', 'contact'];
export const CTA: Key | null = 'give';
export const PAGES: Record<Key, ComponentType> = {
  home: Home,
  about: lazy(() => import('./pages/About')),
  sermons: lazy(() => import('./pages/Sermons')),
  ministries: lazy(() => import('./pages/Ministries')),
  events: lazy(() => import('./pages/Events')),
  give: lazy(() => import('./pages/Give')),
  contact: lazy(() => import('./pages/Contact')),
  privacy: Privacy,
};
