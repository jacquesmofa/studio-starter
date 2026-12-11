/** Every page, in both languages (English main, French under /fr). */
export const ROUTES = {
  home: { en: '/', fr: '/fr' },
  about: { en: '/about', fr: '/fr/a-propos' },
  sermons: { en: '/sermons', fr: '/fr/predications' },
  ministries: { en: '/ministries', fr: '/fr/ministeres' },
  events: { en: '/events', fr: '/fr/evenements' },
  give: { en: '/give', fr: '/fr/donner' },
  contact: { en: '/contact', fr: '/fr/contact' },
  privacy: { en: '/privacy', fr: '/fr/confidentialite' },
} as const;
