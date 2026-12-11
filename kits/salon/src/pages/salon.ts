import type { Lang } from '../lib/i18n';
import services from '../content/services.json';

export type Service = { name: { en: string; fr?: string }; minutes: number | null; price: number | null; from?: boolean; description?: { en: string; fr?: string } };
export type Category = { slug: string; name: { en: string; fr?: string }; items: Service[] };
export const categories = (services as { categories: Category[] }).categories;

export const money = (n: number, lang: Lang) => (lang === 'fr' ? `${n} $` : `$${n}`);
export const duration = (mins: number, lang: Lang) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (!h) return `${m} min`;
  return lang === 'fr' ? `${h} h${m ? ` ${String(m).padStart(2, '0')}` : ''}` : `${h} h${m ? ` ${m} min` : ''}`;
};
