/**
 * Which content files appear in the two website editors (Pages CMS + Sveltia at /admin),
 * under which heading, with friendly labels. Field types come from the JSON itself
 * (scripts/cms-config.mjs). New content: src/content/<...>.json (top level must be an
 * object) → entry below → "npm run cms:config" → commit all.
 */
export const SITE = {
  url: 'https://example.org',
  repo: 'jacquesmofa/REPO-NAME',
  logo: '',
};

export const GROUPS = [
  { name: 'often', label: '1. Sermons, events, ministries, photos' },
  { name: 'settings', label: '2. Service times, giving, contact, Google' },
  { name: 'pages', label: '3. Page text' },
];

export const ENTRIES = [
  { group: 'often', name: 'sermons', label: 'Sermons', file: 'src/content/sermons.json', description: 'Newest first is automatic. Paste the YouTube link; date as YYYY-MM-DD.' },
  { group: 'often', name: 'events', label: 'Events', file: 'src/content/events.json', description: 'Date as YYYY-MM-DD. Past events hide themselves.' },
  { group: 'often', name: 'ministries', label: 'Ministries', file: 'src/content/ministries.json' },
  { group: 'often', name: 'gallery', label: 'Photos', file: 'src/content/gallery.json' },
  { group: 'often', name: 'team', label: 'Leaders', file: 'src/content/team.json' },
  { group: 'settings', name: 'site', label: 'Service times, livestream, giving, contact details', file: 'src/content/site.json', description: 'Empty lines stay hidden on the site.' },
  { group: 'settings', name: 'seo', label: 'Google and sharing: page titles, descriptions', file: 'src/content/seo.json', description: 'Titles under 65 characters, descriptions 120–160.' },
  { group: 'pages', name: 'en', label: 'All page text in English', file: 'src/content/i18n/en.json' },
  { group: 'pages', name: 'fr', label: 'All page text in French', file: 'src/content/i18n/fr.json' },
];

export { FIELD_HINTS } from './cms-hints.mjs';
