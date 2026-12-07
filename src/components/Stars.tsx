import { useEffect, useMemo, useState } from 'react';

interface StarSpec {
  left: string;
  top: string;
  delay: string;
  opacity: number;
}

export function Stars({ small = false }: { small?: boolean }) {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 600 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 600);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const count = small ? 14 : isMobile ? 28 : 70;

  const stars = useMemo<StarSpec[]>(() => {
    const maxTop = small ? 80 : 60;
    return Array.from({ length: count }, (_, idx) => {
      // Deterministic pseudo-random distribution for stable renders
      const s1 = Math.sin(idx * 12.9898 + (small ? 7 : 1)) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const s2 = Math.sin(idx * 78.233 + (small ? 19 : 3)) * 43758.5453;
      const r2 = s2 - Math.floor(s2);
      const s3 = Math.sin(idx * 39.346 + 11) * 43758.5453;
      const r3 = s3 - Math.floor(s3);
      return {
        left: `${r1 * 100}%`,
        top: `${r2 * maxTop}%`,
        delay: `${r3 * 4}s`,
        opacity: 0.2 + r1 * 0.6,
      };
    });
  }, [count, small]);

  return (
    <div className="stars" aria-hidden="true">
      {stars.map((st, idx) => (
        <i
          key={idx}
          style={{
            left: st.left,
            top: st.top,
            animationDelay: st.delay,
            opacity: st.opacity,
          }}
        />
      ))}
    </div>
  );
}
