import { useEffect, useState } from 'react';

const TARGET_MS = new Date('2027-01-21T08:00:00+07:00').getTime();

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

function getRemaining() {
  const s = Math.max(0, Math.floor((TARGET_MS - Date.now()) / 1000));
  return {
    d: pad2(Math.floor(s / 86400)),
    h: pad2(Math.floor((s % 86400) / 3600)),
    m: pad2(Math.floor((s % 3600) / 60)),
    s: pad2(s % 60),
  };
}

export function Countdown() {
  const [time, setTime] = useState(getRemaining);

  useEffect(() => {
    const id = window.setInterval(() => setTime(getRemaining()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="frame">
      <div className="units">
        <div className="u">
          <b>{time.d}</b>
          <span>Days</span>
        </div>
        <div className="u">
          <b>{time.h}</b>
          <span>Hours</span>
        </div>
        <div className="u">
          <b>{time.m}</b>
          <span>Minutes</span>
        </div>
        <div className="u">
          <b>{time.s}</b>
          <span>Seconds</span>
        </div>
      </div>
      <p className="cd-note">Count every second until Crossian Week 2027</p>
    </div>
  );
}
