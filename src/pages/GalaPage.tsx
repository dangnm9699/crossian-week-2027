import { Stars } from '../components/Stars';

export function GalaPage() {
  return (
    <section className="page on" id="p-gala">
      <div className="sky phero">
        <div className="glow" />
        <Stars />
        <div className="wrap z">
          <span className="pill">
            <em>Ha Noi</em>Saturday 23 Jan 2027
          </span>
          <h1 className="ph">
            <span className="n">Employee Appreciation</span>{' '}
            <span className="n">
              <span className="it">Gala</span> 2027
            </span>
          </h1>
          <p className="lead">
            Finding The True North. A night to look back on 2026 and thank every
            Crossian.
          </p>
          <a
            className="cta"
            target="_blank"
            rel="noopener noreferrer"
            href="https://docs.google.com/forms"
          >
            Confirm Your Attendance Before Jan 10, 2027
          </a>
        </div>
      </div>

      <div className="ess">
        <div className="wrap">
          <div className="eyebrow">Event information</div>
          <h2>
            The <span className="it">essentials</span>
          </h2>
          <div className="g g6">
            <div className="c">
              <div className="l">Time</div>
              <div className="v">Sat 23 Jan 2027</div>
              <div className="s">Check-in 17:15</div>
            </div>
            <div className="c">
              <div className="l">Venue</div>
              <div className="v">Ascott Tay Ho</div>
              <div className="s">
                <span className="t">[Map link]</span>
              </div>
            </div>
            <div className="c">
              <div className="l">Who</div>
              <div className="v">All Crossians</div>
              <div className="s">and registered family members</div>
            </div>
            <div className="c">
              <div className="l">Parking</div>
              <div className="v">
                <span className="t">[Basement B1]</span>
              </div>
            </div>
            <div className="c">
              <div className="l">Register by</div>
              <div className="v">
                <span className="t">[dd/mm]</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="night txt">
        <Stars />
        <div className="wrap z agenda">
          <h2>
            The <span className="it">evening</span> at a glance
          </h2>
          <p>
            <b>17:15</b>Check-in, photobooth, Kid&apos;s Space
          </p>
          <p>
            <b>18:00</b>Opening and 2026 recap video
          </p>
          <p>
            <b>18:15</b>CEO speech
          </p>
          <p>
            <b>18:30</b>Crossian Awards
          </p>
          <p>
            <b>18:50</b>Company photo
          </p>
          <p>
            <b>19:00</b>Gala Dinner
          </p>
          <p>
            <b>19:30</b>Performances and Lucky Draw
          </p>
          <p>
            <b>20:20</b>Closing
          </p>
          <p>
            <b>20:30</b>Gala Part 2 (registered guests)
          </p>
          <span className="note">
            Tentative agenda, updated once finalized with BOM.
          </span>
        </div>
      </div>

      <div className="light txt">
        <div className="wrap">
          <h2>Good to know</h2>
          <div className="two">
            <div className="ginfo">
              <h3>Seating plan</h3>
              <p>Table plan by CoE will be posted here from [dd/mm].</p>
            </div>
            <div className="ginfo">
              <h3>Dress code</h3>
              <p>
                Navy, black or white, with gold or silver accents. [Moodboard
                link]
              </p>
            </div>
            <div className="ginfo">
              <h3>Kid&apos;s Space</h3>
              <p>
                A supervised play area throughout the program, with gifts for
                kids on the way out. Ages: [x – y].
              </p>
            </div>
            <div className="ginfo">
              <h3>Gala Part 2</h3>
              <p>
                After 20:30 at [venue], shuttle provided. Registered guests
                only.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="faq">
        <div className="wrap">
          <details className="box">
            <summary>
              <span>
                FAQs for <span className="it">Employee Appreciation Gala</span>
              </span>
              <svg width="14" height="8" viewBox="0 0 10 6" aria-hidden="true">
                <path
                  d="M1 1l4 4 4-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </summary>
            <div className="qa">
              <p className="q">1. How many family members can I bring?</p>
              <p className="a">
                [Maximum number]. Declare everyone when registering, including
                children.
              </p>
              <p className="q">2. How do I get home if I drink?</p>
              <p className="a">
                Do not drive after drinking. Take a taxi and submit the receipt
                for reimbursement per the organizers&apos; post-event guide.
              </p>
              <p className="q">
                3. Is travel support available if I am outside Hanoi?
              </p>
              <p className="a">[Ticket and accommodation policy].</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
