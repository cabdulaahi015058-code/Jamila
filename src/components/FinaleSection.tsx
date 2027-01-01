import { useEffect, useState, type CSSProperties } from 'react';
import { Heart, X } from 'lucide-react';

interface FloatingHeart {
  id: number;
  left: string;
  size: number;
  hx: string;
  hrot: string;
  dur: string;
  delay: string;
  color: string;
}

const HEART_COLORS = ['#7A1C38', '#B83259', '#E06D8D', '#D4AF37', '#F29FB4'];

function generateHeartShower(batchId: number): FloatingHeart[] {
  return Array.from({ length: 30 }, (_, index) => ({
    id: batchId * 100 + index,
    left: `${4 + ((index * 93) % 92)}%`,
    size: 16 + (index % 5) * 8,
    hx: `${((index % 2 === 0 ? 1 : -1) * (20 + (index % 4) * 26))}px`,
    hrot: `${((index % 2 === 0 ? 1 : -1) * (10 + (index % 3) * 14))}deg`,
    dur: `${2.5 + (index % 5) * 0.42}s`,
    delay: `${(index % 10) * 0.12}s`,
    color: HEART_COLORS[index % HEART_COLORS.length],
  }));
}

export function FinaleSection() {
  const [showMessage, setShowMessage] = useState(false);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [batchCounter, setBatchCounter] = useState(0);

  const handleHeartTap = () => {
    const nextBatch = batchCounter + 1;
    setBatchCounter(nextBatch);
    setHearts(generateHeartShower(nextBatch));
    setShowMessage(true);

    window.setTimeout(() => {
      setHearts((prev) =>
        prev.filter((h) => Math.floor(h.id / 100) !== nextBatch)
      );
    }, 4600);
  };

  useEffect(() => {
    if (!showMessage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowMessage(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showMessage]);

  return (
    <section
      id="qalbi"
      className="relative px-5 pt-16 pb-24 sm:px-8 lg:px-12 lg:pt-20 lg:pb-28"
    >
      {/* Full-screen floating hearts shower overlay */}
      {hearts.length > 0 && (
        <div
          className="pointer-events-none fixed inset-0 z-[55] overflow-hidden"
          aria-hidden="true"
        >
          {hearts.map((heart) => {
            const style = {
              left: heart.left,
              bottom: '-32px',
              '--hx': heart.hx,
              '--hrot': heart.hrot,
              '--hdur': heart.dur,
              animationDelay: heart.delay,
            } as CSSProperties;

            return (
              <span
                key={heart.id}
                style={style}
                className="animate-heart-float-up absolute will-change-transform"
              >
                <Heart
                  size={heart.size}
                  fill={heart.color}
                  stroke="none"
                  className="drop-shadow-[0_4px_10px_rgba(122,28,56,0.22)]"
                />
              </span>
            );
          })}
        </div>
      )}

      <div className="mx-auto max-w-xl text-center">
        <div className="glass-keepsake relative overflow-hidden rounded-[30px] px-7 py-12 sm:px-12 sm:py-14">
          <div
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
            aria-hidden="true"
          />

          <p className="font-serif-soft mb-2 text-sm font-semibold tracking-[0.16em] text-[#7A1C38]">
            Qalbiga Taabo
          </p>

          <h2 className="font-display text-balance text-2xl font-medium leading-snug text-[#431826] sm:text-3xl">
            Haddii hadiyaddan yar ay kaa farxisay, taabo qalbigan
          </h2>

          {/* Pulsing interactive heart button */}
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={handleHeartTap}
              aria-label="Taabo qalbigan si aad u furto farriinta sirta ah"
              className="group relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#9E264A] via-[#7A1C38] to-[#5B1228] shadow-[0_18px_42px_-8px_rgba(122,28,56,0.52),0_0_28px_rgba(212,175,55,0.34)] ring-2 ring-[#D4AF37]/60 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-4 focus-visible:ring-offset-white"
            >
              <span
                className="animate-seal-glow absolute -inset-3 rounded-full bg-[#FFE4E8] blur-lg"
                aria-hidden="true"
              />
              <Heart
                size={40}
                className="animate-pulse-heart relative z-10 fill-[#FFF0F5] text-[#FFF0F5] drop-shadow-[0_2px_8px_rgba(255,255,255,0.3)]"
                aria-hidden="true"
              />
            </button>
          </div>

          <p className="mt-6 font-serif-soft text-sm text-[#6E3B4B]">
            Taabo mar kasta oo aad doonayso jacayl &amp; qalbiyaal
          </p>
        </div>

        {/* Quiet keepsake footer */}
        <footer className="mt-14 flex flex-col items-center gap-2 text-center">
          <div className="h-px w-16 bg-[#D4AF37]/45" aria-hidden="true" />
          <p className="font-script mt-3 text-2xl text-[#7A1C38]">
            Jamila · Xiddigta Togdheer
          </p>
          <p className="font-serif-soft text-sm text-[#6E3B4B]">
            Burco, Somaliland · Kalgacayl aan dhammaan
          </p>
        </footer>
      </div>

      {/* Secret Sweet Pop-up Message */}
      {showMessage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Farriin sir ah oo jacayl"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#2E0B16]/70 p-5 backdrop-blur-sm"
          onClick={() => setShowMessage(false)}
        >
          <div
            className="animate-modal-in relative w-full max-w-md rounded-[28px] bg-[#FFF8FA] px-7 py-10 text-center shadow-[0_32px_80px_-14px_rgba(0,0,0,0.5)] ring-1 ring-[#D4AF37]/55"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowMessage(false)}
              aria-label="Xir farriinta"
              className="absolute top-3.5 right-3.5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#7A1C38] transition-colors hover:bg-[#FFE4E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFE4E8] ring-1 ring-[#D4AF37]/50">
              <Heart
                size={30}
                className="animate-pulse-heart fill-[#7A1C38] text-[#7A1C38]"
                aria-hidden="true"
              />
            </div>

            <p className="font-serif-soft text-sm font-semibold tracking-[0.14em] text-[#6E3B4B]">
              Farriin Sir Ah
            </p>

            <h3 className="font-display mt-3 text-balance text-3xl font-semibold leading-tight text-[#7A1C38]">
              Waan ku jeclahay Jamila, hadda iyo weligaa! <span aria-hidden="true">❤️</span>
            </h3>

            <p className="mt-4 font-serif-soft text-[19px] italic leading-relaxed text-[#5B2A3A]">
              Mahadsanid inaad nolosheyda iftiimisay, boqoradda Reer Burco.
            </p>

            <button
              type="button"
              onClick={() => setShowMessage(false)}
              className="mt-8 inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-[#7A1C38] px-8 text-sm font-medium text-white shadow-md transition-colors hover:bg-[#64162D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8FA] whitespace-nowrap shrink-0"
            >
              Waan helay ❤️
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
