import type { CSSProperties } from 'react';

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  scale: number;
  tone: string;
}

const PETALS: PetalConfig[] = [
  { id: 1, left: '6%', size: 18, duration: '17s', delay: '-2s', sway: '34px', opacity: 0.55, scale: 0.95, tone: '#F2B6C6' },
  { id: 2, left: '16%', size: 14, duration: '21s', delay: '-9s', sway: '-28px', opacity: 0.42, scale: 0.85, tone: '#FAD2DC' },
  { id: 3, left: '28%', size: 16, duration: '15s', delay: '-5s', sway: '40px', opacity: 0.48, scale: 1.0, tone: '#E89EB2' },
  { id: 4, left: '41%', size: 13, duration: '19s', delay: '-12s', sway: '-32px', opacity: 0.38, scale: 0.8, tone: '#F7C8D4' },
  { id: 5, left: '54%', size: 19, duration: '18s', delay: '-3s', sway: '30px', opacity: 0.5, scale: 1.05, tone: '#F0B2C2' },
  { id: 6, left: '68%', size: 15, duration: '22s', delay: '-15s', sway: '-38px', opacity: 0.44, scale: 0.9, tone: '#FAD8E0' },
  { id: 7, left: '79%', size: 17, duration: '16s', delay: '-7s', sway: '26px', opacity: 0.52, scale: 0.92, tone: '#E69BB0' },
  { id: 8, left: '91%', size: 14, duration: '20s', delay: '-11s', sway: '-30px', opacity: 0.45, scale: 0.88, tone: '#F7C8D4' },
  { id: 9, left: '22%', size: 12, duration: '23s', delay: '-18s', sway: '22px', opacity: 0.36, scale: 0.78, tone: '#FFE4E8' },
  { id: 10, left: '74%', size: 12, duration: '19s', delay: '-1s', sway: '-24px', opacity: 0.4, scale: 0.82, tone: '#F2B6C6' },
];

const SPARKLES = [
  { id: 1, top: '12%', left: '10%', size: 10, duration: '4.1s', delay: '0s' },
  { id: 2, top: '18%', left: '84%', size: 12, duration: '4.8s', delay: '1.2s' },
  { id: 3, top: '36%', left: '7%', size: 8, duration: '3.9s', delay: '2.1s' },
  { id: 4, top: '48%', left: '92%', size: 11, duration: '5.2s', delay: '0.6s' },
  { id: 5, top: '67%', left: '14%', size: 9, duration: '4.5s', delay: '1.8s' },
  { id: 6, top: '76%', left: '86%', size: 10, duration: '4.3s', delay: '2.8s' },
  { id: 7, top: '88%', left: '24%', size: 8, duration: '5.0s', delay: '0.9s' },
  { id: 8, top: '26%', left: '62%', size: 7, duration: '3.7s', delay: '1.5s' },
];

export function AmbientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Floating rose petals */}
      {PETALS.map((petal) => {
        const style = {
          left: petal.left,
          top: '-6vh',
          '--petal-duration': petal.duration,
          '--petal-delay': petal.delay,
          '--petal-sway': petal.sway,
          '--petal-opacity': petal.opacity,
          '--petal-scale': petal.scale,
        } as CSSProperties;

        return (
          <svg
            key={petal.id}
            style={style}
            width={petal.size}
            height={petal.size * 1.3}
            viewBox="0 0 24 32"
            fill="none"
            className="animate-petal absolute will-change-transform"
          >
            <path
              d="M12 1C18.5 6 23 13.5 21.5 21C20.2 27.2 15.8 31 12 31C8.2 31 3.8 27.2 2.5 21C1 13.5 5.5 6 12 1Z"
              fill={petal.tone}
              fillOpacity="0.88"
            />
            <path
              d="M12 4C11.5 11 11.2 19 12 28"
              stroke="#FFFFFF"
              strokeOpacity="0.35"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </svg>
        );
      })}

      {/* Soft champagne gold sparkles */}
      {SPARKLES.map((sparkle) => {
        const style = {
          top: sparkle.top,
          left: sparkle.left,
          '--sp-duration': sparkle.duration,
          '--sp-delay': sparkle.delay,
        } as CSSProperties;

        return (
          <svg
            key={sparkle.id}
            style={style}
            width={sparkle.size}
            height={sparkle.size}
            viewBox="0 0 24 24"
            fill="none"
            className="animate-sparkle absolute will-change-transform"
          >
            <path
              d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z"
              fill="#D4AF37"
              fillOpacity="0.8"
            />
          </svg>
        );
      })}
    </div>
  );
}
