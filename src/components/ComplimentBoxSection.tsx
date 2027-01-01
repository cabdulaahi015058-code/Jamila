import { useState } from 'react';
import { Heart, MailOpen, RefreshCw } from 'lucide-react';
import { LOVE_COMPLIMENTS } from '../data/keepsakeData';

export function ComplimentBoxSection() {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [animationKey, setAnimationKey] = useState(0);

  const revealNext = () => {
    setCurrentIndex((prev) =>
      prev === null ? 0 : (prev + 1) % LOVE_COMPLIMENTS.length
    );
    setAnimationKey((prev) => prev + 1);
  };

  const activeCompliment =
    currentIndex !== null ? LOVE_COMPLIMENTS[currentIndex] : null;

  return (
    <section
      id="jacayl"
      className="relative px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        {/* Heading */}
        <div className="mb-3 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#D4AF37]/70" aria-hidden="true" />
          <span className="font-serif-soft text-sm font-semibold tracking-[0.14em] text-[#7A1C38]">
            Sanduuqa Jacaylka
          </span>
          <span className="h-px w-10 bg-[#D4AF37]/70" aria-hidden="true" />
        </div>

        <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-[#7A1C38] sm:text-4xl">
          Sababaha Aan Kuu Jeclahay
        </h2>

        {/* Interactive glowing keepsake box */}
        <div className="glass-keepsake relative mt-10 overflow-hidden rounded-[28px] px-6 py-10 sm:px-10 sm:py-12">
          <div
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
            aria-hidden="true"
          />

          {/* Compliment Display */}
          <div className="flex min-h-[175px] flex-col items-center justify-center">
            {activeCompliment ? (
              <div
                key={animationKey}
                className="animate-compliment-in flex max-w-lg flex-col items-center"
              >
                <div className="mb-3 flex items-center gap-2 font-serif-soft text-sm font-medium tracking-[0.12em] text-[#6E3B4B] tabular-nums">
                  <span>{activeCompliment.tag}</span>
                  <span aria-hidden="true" className="text-[#D4AF37]">·</span>
                  <span>
                    {activeCompliment.id} / {LOVE_COMPLIMENTS.length}
                  </span>
                </div>
                <p className="font-serif-soft text-[22px] italic leading-[1.65] text-[#431826] sm:text-[25px]">
                  “{activeCompliment.text}”
                </p>
              </div>
            ) : (
              <div className="flex max-w-md flex-col items-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FFE4E8] text-[#7A1C38] ring-1 ring-[#D4AF37]/45">
                  <Heart size={24} className="fill-[#7A1C38]/20 text-[#7A1C38]" aria-hidden="true" />
                </div>
                <p className="font-serif-soft text-[21px] leading-relaxed text-[#5B2A3A]">
                  Waxaa ku jira {LOVE_COMPLIMENTS.length} sababood oo gaar ah oo aan
                  ku jeclahay, Jamila. Fur mid kasta oo ka mid ah.
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={revealNext}
              className="group relative inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#7A1C38] via-[#8E2444] to-[#7A1C38] px-7 py-3.5 text-[15px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(122,28,56,0.5),0_0_20px_rgba(212,175,55,0.22)] ring-1 ring-[#D4AF37]/50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-10px_rgba(122,28,56,0.58),0_0_26px_rgba(212,175,55,0.38)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <span
                className="animate-shimmer pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/22 to-transparent"
                aria-hidden="true"
              />
              {activeCompliment ? (
                <RefreshCw size={16} className="text-[#F3E5AB]" aria-hidden="true" />
              ) : (
                <MailOpen size={18} className="text-[#F3E5AB]" aria-hidden="true" />
              )}
              <span className="relative z-10 text-center">
                {activeCompliment
                  ? 'Sabab kale oo aan kuu jeclahay'
                  : 'Taabo si aad u hesho sabab aan kuu jeclahay 💌'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
