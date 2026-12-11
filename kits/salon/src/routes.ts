/** Every page, in both languages (English main, French under /fr). */
export const ROUTES = {
  home: { en: '/', fr: '/fr' },
  services: { en: '/services', fr: '/fr/services' },
  book: { en: '/book', fr: '/fr/reserver' },
  gallery: { en: '/gallery', fr: '/fr/galerie' },
  about: { en: '/about', fr: '/fr/a-propos' },
  contact: { en: '/contact', fr: '/fr/contact' },
  privacy: { en: '/privacy', fr: '/fr/confidentialite' },
} as const;
