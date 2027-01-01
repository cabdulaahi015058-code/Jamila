import { useState } from 'react';

interface RomanticPhotoFrameProps {
  src: string;
  alt: string;
  monogram?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
  shimmer?: boolean;
}

export function RomanticPhotoFrame({
  src,
  alt,
  monogram = 'J',
  fallbackTitle = 'Jamila',
  fallbackSubtitle = 'Xiddigta Togdheer',
  className = '',
  imgClassName = '',
  shimmer = true,
}: RomanticPhotoFrameProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#FCE6EC] ${className}`}>
      {/* Luxury illustrated placeholder shown while loading or if image isn't uploaded yet */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ${
          isLoaded && !hasError ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 24%, #FFF9FB 0%, #FFE4EC 48%, #F4C7D5 100%)',
        }}
        aria-hidden={isLoaded && !hasError}
      >
        {/* Fine gold double inner border */}
        <div
          className="pointer-events-none absolute inset-3 rounded-[inherit] border border-[#D4AF37]/30"
          aria-hidden="true"
        />

        {/* Delicate crescent starlight & rose SVG motif */}
        <svg
          width="96"
          height="96"
          viewBox="0 0 120 120"
          fill="none"
          className="mb-3 opacity-85"
          aria-hidden="true"
        >
          {/* Outer botanical wreath ring */}
          <circle
            cx="60"
            cy="60"
            r="46"
            stroke="#D4AF37"
            strokeOpacity="0.45"
            strokeWidth="0.9"
            strokeDasharray="3 4"
          />
          <circle
            cx="60"
            cy="60"
            r="38"
            stroke="#7A1C38"
            strokeOpacity="0.16"
            strokeWidth="0.9"
          />
          {/* Tiny starlight crown above */}
          <path
            d="M60 8L62.2 15.8L70 18L62.2 20.2L60 28L57.8 20.2L50 18L57.8 15.8L60 8Z"
            fill="#D4AF37"
            fillOpacity="0.72"
          />
          {/* Small flanking sparkles */}
          <path
            d="M28 32L29.2 35.8L33 37L29.2 38.2L28 42L26.8 38.2L23 37L26.8 35.8L28 32Z"
            fill="#D4AF37"
            fillOpacity="0.48"
          />
          <path
            d="M92 32L93.2 35.8L97 37L93.2 38.2L92 42L90.8 38.2L87 37L90.8 35.8L92 32Z"
            fill="#D4AF37"
            fillOpacity="0.48"
          />
          {/* Center stylized rose bloom silhouette */}
          <path
            d="M60 94C49 94 42 86 42 75C42 66 49 60 56 60C51 54 53 46 60 44C67 46 69 54 64 60C71 60 78 66 78 75C78 86 71 94 60 94Z"
            fill="#7A1C38"
            fillOpacity="0.11"
          />
          <path
            d="M46 92C51 87 56 85 60 85C64 85 69 87 74 92"
            stroke="#D4AF37"
            strokeOpacity="0.6"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <text
            x="60"
            y="69"
            textAnchor="middle"
            fill="#7A1C38"
            style={{
              fontFamily: '"Dancing Script", cursive',
              fontSize: '36px',
              fontWeight: 700,
            }}
          >
            {monogram}
          </text>
        </svg>

        <p className="font-display text-xl font-medium tracking-tight text-[#7A1C38]">
          {fallbackTitle}
        </p>
        <p className="font-serif-soft mt-1 text-sm tracking-wide text-[#6E3B4B]">
          {fallbackSubtitle}
        </p>
        <span className="mt-4 h-px w-10 bg-[#D4AF37]/55" aria-hidden="true" />
      </div>

      {!hasError && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover object-top transition-opacity duration-700 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}

      {/* Subtle gold photo-frame shimmer */}
      {shimmer && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="animate-shimmer absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/22 to-transparent" />
        </div>
      )}
    </div>
  );
}
