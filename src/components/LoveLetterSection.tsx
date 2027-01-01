import { Heart } from 'lucide-react';
import { ROMANTIC_SIGHTLINES } from '../data/keepsakeData';

export function LoveLetterSection() {
  return (
    <section
      id="warqad"
      className="relative px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-3xl">
        {/* Section kicker */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-10 bg-[#D4AF37]/70" aria-hidden="true" />
            <span className="font-serif-soft text-sm font-semibold tracking-[0.14em] text-[#7A1C38]">
              Burco &amp; Qalbigayga
            </span>
            <span className="h-px w-10 bg-[#D4AF37]/70" aria-hidden="true" />
          </div>
          <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-[#7A1C38] sm:text-4xl">
            Warqad Qalbiga Ka Soo Baxday
          </h2>
        </div>

        {/* Sleek glassmorphism letter card */}
        <article className="glass-keepsake relative overflow-hidden rounded-[28px] px-7 py-10 sm:px-12 sm:py-14">
          {/* Subtle top gold hairline accent */}
          <div
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
            aria-hidden="true"
          />

          {/* Subtle corner ornaments */}
          <svg
            className="pointer-events-none absolute top-4 left-4 h-7 w-7 text-[#D4AF37]/45"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <path d="M1 18V4C1 2.34 2.34 1 4 1H18" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <svg
            className="pointer-events-none absolute top-4 right-4 h-7 w-7 text-[#D4AF37]/45"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <path d="M27 18V4C27 2.34 25.66 1 24 1H10" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <svg
            className="pointer-events-none absolute bottom-4 left-4 h-7 w-7 text-[#D4AF37]/45"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <path d="M1 10V24C1 25.66 2.34 27 4 27H18" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <svg
            className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 text-[#D4AF37]/45"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <path d="M27 10V24C27 25.66 25.66 27 24 27H10" stroke="currentColor" strokeWidth="1.2" />
          </svg>

          <p className="font-script mb-5 text-3xl text-[#7A1C38] sm:text-4xl">
            Jamila qaalida ah,
          </p>

          <div className="space-y-5 font-serif-soft text-[20px] leading-[1.78] text-[#431826] sm:text-[22px]">
            <p className="font-medium text-[#7A1C38]">
              {ROMANTIC_SIGHTLINES[0]}
            </p>
            <p>
              {ROMANTIC_SIGHTLINES[1]}
            </p>
            <p className="text-[18px] leading-[1.75] text-[#6E3B4B] sm:text-[19px]">
              Marka magacaaga la soo qaado, qalbigaygu wuxuu dareemaa degenaansho
              iyo farxad aan la qiyaasi karin. Waxaad ii tahay riyo rumowday iyo
              hadiyad qaali ah oo nolosheyda soo gashay.
            </p>
          </div>

          <div className="my-8 h-px w-full bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/45 to-[#D4AF37]/10" />

          {/* Signature footer */}
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-serif-soft text-[17px] italic text-[#6E3B4B]">
                Kalgacayl aan dhammaan,
              </p>
              <p className="font-script mt-1 flex items-center gap-2 text-3xl font-semibold text-[#7A1C38] sm:text-4xl">
                <span>Apdalle</span>
                <Heart
                  size={20}
                  className="fill-[#7A1C38] text-[#7A1C38]"
                  aria-label="qalbi"
                />
              </p>
            </div>

            <div className="font-serif-soft text-sm tracking-[0.14em] text-[#6E3B4B]">
              Togdheer · Somaliland
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
