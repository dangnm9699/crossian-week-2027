import { Countdown } from '../components/Countdown';
import { EventCards } from '../components/EventCards';
import { Stars } from '../components/Stars';
import { PageId } from '../data/events';

export function HomePage({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  return (
    <section className="page on" id="p-home">
      <div className="sky hero">
        <div className="glow" />
        <Stars />
        <div className="cur c1" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path d="M3 2l18 8-8 3-3 8z" />
          </svg>
          <span>Culture Team</span>
        </div>
        <div className="cur c2" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path d="M3 2l18 8-8 3-3 8z" />
          </svg>
          <span>OCC Team</span>
        </div>

        <div className="inner z">
          <span className="pill">
            <em>NEW</em>
            <span>Crossian&apos;s first ever company-event hub</span>
          </span>
          <h1 className="h1">
            Crossian <span className="it">Week</span> 2027
          </h1>
          <p className="sub">
            Three days, three events for Crossians. Culture Onboarding, Town
            Hall Q1 and the Employee Appreciation Gala, all in one place.
          </p>
          <Countdown />
        </div>
      </div>

      <div className="cards-sec">
        <div className="wrap">
          <EventCards onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}
