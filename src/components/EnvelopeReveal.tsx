import { useState, type CSSProperties } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface EnvelopeRevealProps {
  onOpenStart: () => void;
  onOpened: () => void;
}

const BURST_PARTICLES = Array.from({ length: 28 }, (_, index) => {
  const angle = (index / 28) * Math.PI * 2;
  const distance = 120 + (index % 5) * 48;
  const tx = Math.cos(angle) * distance;
  const ty = Math.sin(angle) * distance - 120;
  const isGold = index % 3 === 0;
  const isHeart = index % 4 === 1;
  return {
    id: index,
    tx: `${Math.round(tx)}px`,
    ty: `${Math.round(ty)}px`,
    rot: `${(index % 2 === 0 ? 1 : -1) * (160 + (index % 4) * 55)}deg`,
    dur: `${1.35 + (index % 4) * 0.22}s`,
    size: isGold ? 13 : 16 + (index % 3) * 4,
    color: isGold ? '#D4AF37' : index % 2 === 0 ? '#E89EB2' : '#7A1C38',
    isGold,
    isHeart,
  };
});

export function EnvelopeReveal({ onOpenStart, onOpened }: EnvelopeRevealProps) {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'fading'>('sealed');

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    onOpenStart();

    window.setTimeout(() => {
      setStage('fading');
    }, 1050);

    window.setTimeout(() => {
      onOpened();
    }, 1650);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex min-h-svh flex-col items-center justify-center px-5 py-10 transition-opacity duration-700 ${
        stage === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(ellipse 90% 65% at 50% 25%, #FFFFFF 0%, #FFF0F5 45%, #FDE0E7 100%)',
      }}
    >
      {/* Subtle corner gold flourishes */}
      <div className="pointer-events-none absolute inset-4 rounded-[28px] border border-[#D4AF37]/25 sm:inset-8" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-6 rounded-[22px] border border-[#D4AF37]/12 sm:inset-10" aria-hidden="true" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        {/* Quiet editorial kicker */}
        <div className="mb-6 flex items-center gap-3 text-[12px] tracking-[0.22em] text-[#7A1C38]/80 uppercase">
          <span className="h-px w-7 bg-[#D4AF37]/60" aria-hidden="true" />
          <span className="font-serif-soft text-sm font-medium tracking-[0.18em] normal-case">
            Xiddigta Togdheer · Burco
          </span>
          <span className="h-px w-7 bg-[#D4AF37]/60" aria-hidden="true" />
        </div>

        {/* Heading text above envelope */}
        <p className="font-serif-soft mb-1 text-lg tracking-wide text-[#6E3B4B] sm:text-xl">
          Hadiyad Qaas Ah oo Ku Socota:
        </p>
        <h1 className="font-display mb-9 text-4xl font-semibold tracking-tight text-[#7A1C38] sm:text-5xl">
          Jamila <span aria-hidden="true">🌹</span>
        </h1>

        {/* Wax-sealed Luxury Envelope */}
        <div className="relative mb-10 w-full max-w-[330px] sm:max-w-[360px]">
          {/* Celebratory petal & sparkle burst */}
          {stage !== 'sealed' && (
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-40 h-0 w-0"
              aria-hidden="true"
            >
              {BURST_PARTICLES.map((p) => {
                const style = {
                  '--tx': p.tx,
                  '--ty': p.ty,
                  '--rot': p.rot,
                  '--bdur': p.dur,
                } as CSSProperties;

                return (
                  <span
                    key={p.id}
                    style={style}
                    className="animate-burst-petal absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    {p.isGold ? (
                      <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"
                          fill="#D4AF37"
                        />
                      </svg>
                    ) : p.isHeart ? (
                      <Heart
                        size={p.size}
                        fill={p.color}
                        stroke="none"
                        className="opacity-90"
                      />
                    ) : (
                      <svg width={p.size} height={p.size * 1.25} viewBox="0 0 24 32" fill="none">
                        <path
                          d="M12 1C18.5 6 23 13.5 21.5 21C20.2 27.2 15.8 31 12 31C8.2 31 3.8 27.2 2.5 21C1 13.5 5.5 6 12 1Z"
                          fill={p.color}
                        />
                      </svg>
                    )}
                  </span>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={handleOpen}
            aria-label="Furo hadiyaddaada Jamila"
            className={`group relative block w-full cursor-pointer text-left transition-transform duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF0F5] ${
              stage === 'sealed' ? 'animate-float-gentle hover:scale-[1.02]' : 'scale-[1.03]'
            }`}
          >
            {/* Outer envelope shadow base */}
            <div className="relative aspect-[1.54/1] w-full rounded-2xl bg-gradient-to-br from-[#FFFFFF] via-[#FFF6F9] to-[#FCE4EB] shadow-[0_28px_60px_-20px_rgba(122,28,56,0.28),0_4px_20px_-6px_rgba(212,175,55,0.28)] ring-1 ring-[#D4AF37]/40">
              {/* Rising inner letter card peek */}
              <div
                className={`absolute inset-x-4 bottom-3 z-10 flex flex-col items-center justify-start rounded-xl border border-[#D4AF37]/30 bg-white px-4 pt-5 pb-4 text-center shadow-sm transition-transform duration-700 ease-out ${
                  stage === 'sealed' ? 'h-[78%] translate-y-0' : 'h-[86%] -translate-y-16'
                }`}
              >
                <span className="font-script text-2xl text-[#7A1C38]">Jamila,</span>
                <span className="mt-1 font-serif-soft text-sm text-[#6E3B4B]">
                  Qalbigaaga dahabiga ah...
                </span>
                <div className="mt-3 h-px w-12 bg-[#D4AF37]/50" />
              </div>

              {/* Left & right triangular envelope folds */}
              <svg
                className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-2xl"
                viewBox="0 0 360 234"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0 0L180 126L0 234Z" fill="#FFF2F6" />
                <path d="M360 0L180 126L360 234Z" fill="#FDE9EF" />
                <path d="M0 234L180 112L360 234Z" fill="#FFFFFF" />
                <path
                  d="M0 234L180 112L360 234"
                  fill="none"
                  stroke="#D4AF37"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
                <path
                  d="M0 0L180 126L360 0"
                  fill="none"
                  stroke="#D4AF37"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                />
              </svg>

              {/* Animated Top Flap */}
              <div
                className={`envelope-flap absolute inset-x-0 top-0 z-30 h-[57%] origin-top ${
                  stage !== 'sealed' ? 'envelope-flap-open' : ''
                }`}
                aria-hidden="true"
              >
                <svg
                  className="h-full w-full drop-shadow-[0_6px_12px_rgba(122,28,56,0.12)]"
                  viewBox="0 0 360 134"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 16Q0 0 16 0H344Q360 0 360 16L189 128Q180 134 171 128Z"
                    fill="#FFF7FA"
                    stroke="#D4AF37"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>

              {/* Burgundy & Champagne Gold Wax Seal */}
              <div
                className={`absolute left-1/2 top-[51%] z-40 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                  stage !== 'sealed' ? 'scale-0 opacity-0' : 'scale-100 opacity-100 group-hover:scale-105'
                }`}
              >
                <span
                  className="animate-seal-glow absolute -inset-2.5 rounded-full bg-[#D4AF37]/30 blur-md"
                  aria-hidden="true"
                />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_28%,#A32B4F_0%,#7A1C38_55%,#531024_100%)] shadow-[0_8px_22px_rgba(91,18,40,0.45),inset_0_2px_4px_rgba(255,230,238,0.28)] ring-2 ring-[#D4AF37]/75">
                  <div className="flex h-12 w-12 flex-col items-center justify-center rounded-full border border-[#E8CF7A]/55">
                    <Heart size={13} className="fill-[#F3E5AB] text-[#F3E5AB]" />
                    <span className="font-script -mt-0.5 text-lg leading-none font-bold text-[#F3E5AB]">
                      J
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Glowing primary reveal button */}
        <button
          type="button"
          onClick={handleOpen}
          disabled={stage !== 'sealed'}
          className="group relative inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#7A1C38] via-[#8E2444] to-[#7A1C38] px-8 py-3.5 text-base font-medium tracking-wide text-white shadow-[0_14px_34px_-10px_rgba(122,28,56,0.55),0_0_22px_rgba(212,175,55,0.3)] ring-1 ring-[#D4AF37]/50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(122,28,56,0.6),0_0_30px_rgba(212,175,55,0.48)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF0F5] disabled:opacity-80 whitespace-nowrap shrink-0"
        >
          <span
            className="animate-shimmer pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            aria-hidden="true"
          />
          <Sparkles size={17} className="text-[#F3E5AB]" aria-hidden="true" />
          <span className="relative z-10">Furo Hadiyaddaada</span>
        </button>

        <p className="mt-5 font-serif-soft text-sm text-[#6E3B4B]/85">
          Cod &amp; hees macaan ayaa isla markaaba bilaabmaya
        </p>
      </div>
    </div>
  );
}
