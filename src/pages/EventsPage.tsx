import { EventCards } from '../components/EventCards';
import { Stars } from '../components/Stars';
import { PageId } from '../data/events';

export function EventsPage({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  return (
    <section className="page on" id="p-events">
      <div
        className="night cards-sec"
        style={{ paddingTop: 56, minHeight: 'calc(100vh - 64px - 96px)' }}
      >
        <Stars />
        <div className="wrap z">
          <h2 className="sec-title">
            <span className="it">Upcoming</span> - Company Events 2027
          </h2>
          <EventCards onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}
