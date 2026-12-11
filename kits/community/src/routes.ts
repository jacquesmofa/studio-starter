/** Every page, in both languages (English main, French under /fr). Keys are used everywhere else. */
export const ROUTES = {
  home: { en: '/', fr: '/fr' },
  about: { en: '/about', fr: '/fr/a-propos' },
  programs: { en: '/programs', fr: '/fr/programmes' },
  events: { en: '/events', fr: '/fr/evenements' },
  gallery: { en: '/gallery', fr: '/fr/galerie' },
  involved: { en: '/get-involved', fr: '/fr/s-impliquer' },
  contact: { en: '/contact', fr: '/fr/contact' },
  privacy: { en: '/privacy', fr: '/fr/confidentialite' },
} as const;
