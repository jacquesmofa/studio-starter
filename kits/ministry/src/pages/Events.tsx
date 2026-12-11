import PageHero from '../components/PageHero';
import EventList, { type EventItem } from '../components/EventList';
import { useLang } from '../lib/i18n';
import events from '../content/events.json';

export default function Events() {
  const { t } = useLang();
  return (
    <>
      <PageHero kicker={t.events.hero.kicker} title={t.events.hero.title} intro={t.events.hero.intro} />
      <section className="wrap py-20"><EventList items={events.items as EventItem[]} empty={t.events.none} more={t.events.details} /></section>
    </>
  );
}
