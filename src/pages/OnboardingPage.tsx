import { Stars } from '../components/Stars';

export function OnboardingPage() {
  return (
    <section className="page on" id="p-onboarding">
      <div className="sky phero">
        <div className="glow" />
        <Stars />
        <div className="wrap z">
          <span className="pill">
            <em>Ha Noi</em>Thursday 21 Jan 2027
          </span>
          <h1 className="ph">
            Culture <span className="it">Onboarding</span>
          </h1>
          <p className="lead">
            An introduction to Crossian culture for Crossian newbies.
          </p>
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
              <div className="v">Thu 21 Jan 2027</div>
              <div className="s">13:30 - 15:30</div>
            </div>
            <div className="c">
              <div className="l">Venue</div>
              <div className="v">Lacasa</div>
              <div className="s">Ha Noi</div>
            </div>
            <div className="c w">
              <div>
                <div className="l">Participants &middot; Required</div>
                <div className="v">Joined after Summer Summit</div>
              </div>
              <a
                className="btn"
                href="#onboarding"
                onClick={(e) => e.preventDefault()}
              >
                List
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="night txt">
        <Stars />
        <div className="wrap z agenda">
          <h2>
            The <span className="it">flow</span> of the session
          </h2>
          <p>
            <b>[hh:mm]</b>[Welcome]
          </p>
          <p>
            <b>[hh:mm]</b>[The Crossian story]
          </p>
          <p>
            <b>[hh:mm]</b>[Our 6 core values]
          </p>
          <p>
            <b>[hh:mm]</b>[Team activity]
          </p>
          <p>
            <b>[hh:mm]</b>[Q&amp;A and close]
          </p>
        </div>
      </div>

      <div className="light txt">
        <div className="wrap">
          <h2>
            Before you <span className="it">join</span>
          </h2>
          <p>[Bring your laptop]</p>
          <p>[Finish the pre-reading]</p>
        </div>
      </div>

      <div className="faq">
        <div className="wrap">
          <details className="box">
            <summary>
              <span>
                FAQs for <span className="it">Culture Onboarding</span>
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
                1. Are Crossians required to join Culture Onboarding?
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
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
