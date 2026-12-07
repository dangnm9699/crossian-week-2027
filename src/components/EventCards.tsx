import { EVENTS, PageId } from '../data/events';
import { Stars } from './Stars';

export function EventCards({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  return (
    <div className="cards">
      {EVENTS.map((ev) => (
        <a
          key={ev.id}
          className="card"
          href={`#${ev.id}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(ev.id);
          }}
        >
          <div className={`art ${ev.art}`}>
            <Stars small />
            <div className="d">
              <small>{ev.dow} · Jan</small>
              {ev.day}
            </div>
          </div>
          <div className="body">
            <h3>{ev.name}</h3>
            <div className="dt">{ev.date}</div>
            <span className="more">View more &gt;&gt;</span>
          </div>
        </a>
      ))}
    </div>
  );
}
