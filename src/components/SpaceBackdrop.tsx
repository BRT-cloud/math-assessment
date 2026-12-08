import React from 'react';

const STARS = [
  { x: 6, y: 12, r: 1.4, delay: '0s' },
  { x: 14, y: 28, r: 2.0, delay: '0.8s' },
  { x: 22, y: 8, r: 1.3, delay: '1.5s' },
  { x: 31, y: 20, r: 1.8, delay: '2.1s' },
  { x: 43, y: 10, r: 1.5, delay: '0.4s' },
  { x: 56, y: 16, r: 2.1, delay: '1.2s' },
  { x: 68, y: 7, r: 1.4, delay: '2.6s' },
  { x: 79, y: 22, r: 1.8, delay: '0.6s' },
  { x: 89, y: 14, r: 2.2, delay: '1.9s' },
  { x: 94, y: 31, r: 1.3, delay: '0.2s' },
  { x: 9, y: 54, r: 1.6, delay: '1.1s' },
  { x: 18, y: 76, r: 2.0, delay: '2.4s' },
  { x: 29, y: 63, r: 1.3, delay: '0.9s' },
  { x: 47, y: 84, r: 1.7, delay: '1.7s' },
  { x: 63, y: 72, r: 1.4, delay: '2.9s' },
  { x: 75, y: 88, r: 2.1, delay: '0.5s' },
  { x: 86, y: 61, r: 1.6, delay: '1.4s' },
  { x: 92, y: 82, r: 1.9, delay: '2.2s' },
];

export const SpaceBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      style={{
        background:
          'radial-gradient(circle at 18% 15%, rgba(56, 189, 248, 0.16), transparent 42%), radial-gradient(circle at 84% 22%, rgba(167, 139, 250, 0.16), transparent 40%), radial-gradient(circle at 50% 95%, rgba(16, 185, 129, 0.12), transparent 45%), linear-gradient(180deg, #070D1F 0%, #0D1836 55%, #09122B 100%)',
      }}
    >
      {/* Distant Starfield */}
      <svg className="w-full h-full opacity-90" preserveAspectRatio="none" viewBox="0 0 100 100">
        {STARS.map((s, idx) => (
          <circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r={s.r * 0.18}
            fill="#F8FBFF"
            className="star-twinkle"
            style={{ animationDelay: s.delay }}
          />
        ))}
      </svg>

      {/* Distant Ringed Planet Silhouette (top right) */}
      <svg
        viewBox="0 0 220 140"
        className="absolute -top-6 -right-10 w-56 md:w-72 opacity-35"
      >
        <ellipse
          cx="110"
          cy="74"
          rx="94"
          ry="24"
          fill="none"
          stroke="#A78BFA"
          strokeWidth="6"
          transform="rotate(-14 110 74)"
        />
        <circle cx="110" cy="70" r="44" fill="url(#planetGrad)" />
        <path
          d="M 24 85 A 94 24 -14 0 0 198 58"
          fill="none"
          stroke="#C4B5FD"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="planetGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>
        </defs>
      </svg>

      {/* Distant Crescent Moon (bottom left) */}
      <svg
        viewBox="0 0 140 140"
        className="absolute bottom-6 -left-8 w-36 md:w-44 opacity-25"
      >
        <circle cx="70" cy="70" r="48" fill="#38BDF8" />
        <circle cx="90" cy="58" r="42" fill="#09122B" />
      </svg>
    </div>
  );
};
