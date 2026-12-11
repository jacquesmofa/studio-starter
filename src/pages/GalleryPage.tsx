import PageHero from '../components/PageHero';
import Gallery from '../components/Gallery';
import { useLang } from '../lib/i18n';

export default function GalleryPage() {
  const { t } = useLang();
  const g = t.galleryPage.hero;
  return (
    <>
      <PageHero kicker={g.kicker} title={g.title} intro={g.intro} />
      <section className="wrap py-20"><Gallery /></section>
    </>
  );
}
