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
  { name: 'often', label: '1. Services, prices and photos' },
  { name: 'settings', label: '2. Salon details, booking, Google' },
  { name: 'pages', label: '3. Page text' },
];

export const ENTRIES = [
  { group: 'often', name: 'services', label: 'Services & prices', file: 'src/content/services.json', description: 'Each service: name, minutes and price. Empty price = "on request". Tick "from" for starting prices.' },
  { group: 'often', name: 'gallery', label: 'Gallery photos', file: 'src/content/gallery.json', description: 'Only the salon\'s own work.' },
  { group: 'settings', name: 'site', label: 'Salon details: phone, hours, booking link, WhatsApp', file: 'src/content/site.json', description: 'booking.url = the booking app page (Setmore, Square, Fresha…). embed = show it inside the page. Empty lines stay hidden.' },
  { group: 'settings', name: 'seo', label: 'Google and sharing: page titles, descriptions', file: 'src/content/seo.json', description: 'Titles under 65 characters, descriptions 120–160.' },
  { group: 'pages', name: 'en', label: 'All page text in English', file: 'src/content/i18n/en.json' },
  { group: 'pages', name: 'fr', label: 'All page text in French', file: 'src/content/i18n/fr.json' },
];

export { FIELD_HINTS } from './cms-hints.mjs';
