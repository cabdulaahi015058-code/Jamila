import { ChevronDown } from 'lucide-react';
import { HERO_PHOTO_SRC } from '../data/keepsakeData';
import { RomanticPhotoFrame } from './RomanticPhotoFrame';

export function HeroSection() {
  return (
    <section
      id="bilow"
      className="relative flex min-h-[calc(100svh-12px)] w-full items-center px-5 pt-16 pb-16 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Copy Column */}
        <div className="animate-reveal-rise flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          {/* Quiet editorial location kicker (no pill enclosure) */}
          <div className="mb-5 flex items-center gap-3 text-[#7A1C38]">
            <span className="h-px w-8 bg-[#D4AF37]" aria-hidden="true" />
            <span className="font-serif-soft text-[15px] font-semibold tracking-[0.12em]">
              Xiddigta Togdheer · Reer Burco
            </span>
            <span className="h-px w-8 bg-[#D4AF37] lg:hidden" aria-hidden="true" />
          </div>

          <h1
            className="font-display text-balance text-[#7A1C38]"
            style={{
              fontSize: 'clamp(2.55rem, 6vw, 4.45rem)',
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
            }}
          >
            Jamila,{' '}
            <span className="font-serif-soft italic font-normal text-[#96304E]">
              Quruxdii Dunida
            </span>
          </h1>

          <p className="mt-6 max-w-[46ch] text-[16px] leading-[1.75] text-[#5B2A3A] sm:text-[17px]">
            Dunida oo dhan, adigaan kaa doortay. Qosolkaaga iyo quruxdaada waa
            iftiinka nolosheyda.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#warqad"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#7A1C38] px-7 py-3 text-[15px] font-medium text-white shadow-[0_12px_28px_-10px_rgba(122,28,56,0.5)] ring-1 ring-[#D4AF37]/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#64162D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF0F5] whitespace-nowrap shrink-0"
            >
              <span>Akhri Warqadda</span>
              <ChevronDown size={16} aria-hidden="true" />
            </a>

            <a
              href="#sawirro"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#D4AF37]/55 bg-white/75 px-6 py-3 text-[15px] font-medium text-[#7A1C38] backdrop-blur-sm transition-all duration-200 hover:border-[#D4AF37] hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF0F5] whitespace-nowrap shrink-0"
            >
              Sawirrada Quruxda
            </a>
          </div>

          {/* Delicate signature dedication */}
          <div className="mt-10 flex items-center gap-3 text-[#6E3B4B]">
            <span className="font-script text-2xl text-[#7A1C38]">
              Adiga oo kaliya
            </span>
            <span aria-hidden="true" className="text-[#D4AF37]">·</span>
            <span className="font-serif-soft text-sm tracking-wide">
              Hadiyad qalbiga ka soo baxday
            </span>
          </div>
        </div>

        {/* Luxury Golden-Bordered Arch Frame Portrait */}
        <div
          className="animate-reveal-rise flex flex-col items-center lg:col-span-6"
          style={{ animationDelay: '140ms' }}
        >
          <div className="animate-float-gentle relative w-full max-w-[330px] sm:max-w-[375px]">
            {/* Ambient warm halo behind arch */}
            <div
              className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.2)_0%,rgba(255,228,232,0.35)_45%,transparent_72%)] blur-2xl"
              aria-hidden="true"
            />

            {/* Arch frame */}
            <div className="gold-arch-frame relative">
              <div className="gold-arch-inner aspect-[3/4] w-full">
                <RomanticPhotoFrame
                  src={HERO_PHOTO_SRC}
                  alt="Jamila — Xiddigta Togdheer"
                  monogram="J"
                  fallbackTitle="Jamila"
                  fallbackSubtitle="Xiddigta Togdheer · Burco"
                  className="h-full w-full"
                  shimmer={true}
                />
              </div>

              {/* Tiny gold ornament at arch crown */}
              <div
                className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2"
                aria-hidden="true"
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <circle cx="14" cy="14" r="12" fill="#FFF0F5" stroke="#D4AF37" strokeWidth="1.2" />
                  <path
                    d="M14 5L15.9 12.1L23 14L15.9 15.9L14 23L12.1 15.9L5 14L12.1 12.1L14 5Z"
                    fill="#D4AF37"
                  />
                </svg>
              </div>
            </div>

            <p className="font-serif-soft mt-5 text-center text-[15px] italic text-[#6E3B4B]">
              “Qosolkaaga iyo quruxdaada waa iftiinka nolosheyda.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
