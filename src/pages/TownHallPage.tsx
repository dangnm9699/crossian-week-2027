import { Stars } from '../components/Stars';

export function TownHallPage() {
  return (
    <section className="page on" id="p-townhall">
      <div className="sky phero">
        <div className="glow" />
        <Stars />
        <div className="wrap z">
          <span className="pill">
            <em>Ha Noi</em>Friday 22 Jan 2027
          </span>
          <h1 className="ph">
            <span className="n">Town Hall</span>{' '}
            <span className="n it">Q1.2027</span>
          </h1>
          <p className="lead">2026 Recap . 2027 Direction . CoE Workshops.</p>
          <a
            className="cta"
            target="_blank"
            rel="noopener noreferrer"
            href="https://docs.google.com/forms"
          >
            Open Town Hall Q&amp;A
          </a>
        </div>
      </div>

      <div className="ess">
        <div className="wrap">
          <div className="eyebrow">Event information</div>
          <h2>
            The <span className="it">essentials</span>
          </h2>
          <div className="g">
            <div className="c">
              <div className="l">Time</div>
              <div className="v">Fri 22 Jan 2027</div>
              <div className="s">
                Full day <span className="t">[hh:mm - hh:mm]</span>
              </div>
            </div>
            <div className="c">
              <div className="l">Venue</div>
              <div className="v">
                <span className="t">[Venue]</span>
              </div>
              <div className="s">
                <span className="t">[Livestream link]</span>
              </div>
            </div>
            <div className="c">
              <div className="l">Who</div>
              <div className="v">All Crossians</div>
              <div className="s">Attendance required</div>
            </div>
            <div className="c">
              <div className="l">Lunch</div>
              <div className="v">
                <span className="t">[Per meeting package]</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="night txt">
        <Stars />
        <div className="wrap z agenda">
          <h2>
            One day, <span className="it">two</span> halves
          </h2>
          <div className="two">
            <div>
              <h3>Morning</h3>
              <p>
                <b>[hh:mm]</b>[Check-in]
              </p>
              <p>
                <b>[hh:mm]</b>[Part 1: Business update]
              </p>
              <p>
                <b>[hh:mm]</b>[Part 2]
              </p>
              <p>
                <b>[hh:mm]</b>[Lunch break]
              </p>
            </div>
            <div>
              <h3>Afternoon</h3>
              <p>
                <b>[hh:mm]</b>[Part 3]
              </p>
              <p>
                <b>[hh:mm]</b>[Q&amp;A with Leadership]
              </p>
              <p>
                <b>[hh:mm]</b>[Close]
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
                FAQs for <span className="it">Town Hall</span>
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
              <p className="q">
                1. Are Crossians required to join Town Hall Q1?
              </p>
              <p className="a">
                Onboarding is required for Crossians who joined after Summer
                Summit. Check out participants list HERE
              </p>
              <p className="q">2. What if I have a schedule conflict?</p>
              <p className="a">
                Please discuss &amp; get final decision from your CoE Manager.
                Then, notify OCC via email poe.occ@crossian.com
              </p>
              <p className="q">3. Can I watch online if I am remote?</p>
              <p className="a">No</p>
              <p className="q">4. How can I send questions to Leadership?</p>
              <p className="a">
                Tap &quot;Open Town Hall Q&amp;A&quot; at the top of the page.
                You can send questions before or during the session, anonymously
                if you prefer.
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
