import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';

export default function NotFound() {
  const { t, to } = useLang();
  return (
    <section className="wrap flex min-h-[70vh] flex-col items-start justify-center pt-24">
      <p className="kicker">404</p>
      <h1 className="mt-3 font-display text-5xl text-ink">{t.meta.notFound}</h1>
      <Link to={to('home')} className="btn mt-8">{t.meta.backHome}</Link>
    </section>
  );
}
