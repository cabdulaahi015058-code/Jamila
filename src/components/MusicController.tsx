import type { CSSProperties } from 'react';
import { Disc3, Pause, Play } from 'lucide-react';

interface MusicControllerProps {
  isPlaying: boolean;
  onToggle: () => void;
  audioAvailable: boolean;
}

export function MusicController({
  isPlaying,
  onToggle,
  audioAvailable,
}: MusicControllerProps) {
  if (!audioAvailable) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Jooji heesta' : 'Daar heesta'}
      title={isPlaying ? 'Jooji heesta' : 'Daar heesta'}
      className="glass-control fixed top-4 right-4 z-40 flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full py-1.5 pl-2 pr-3.5 text-[#7A1C38] transition-all duration-200 hover:scale-[1.03] hover:bg-white/95 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:top-5 sm:right-6"
    >
      {/* Spinning vinyl icon */}
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#7A1C38] to-[#5B1228] text-[#F3E5AB] shadow-inner">
        <Disc3
          size={18}
          className={isPlaying ? 'animate-vinyl-spin' : ''}
          aria-hidden="true"
        />
      </span>

      {/* Animated equalizer bars */}
      <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
        {[
          { dur: '0.78s', delay: '0s', height: '100%' },
          { dur: '0.96s', delay: '0.18s', height: '78%' },
          { dur: '0.68s', delay: '0.32s', height: '92%' },
        ].map((bar, idx) => {
          const style = {
            height: bar.height,
            '--eq-dur': bar.dur,
            '--eq-delay': bar.delay,
          } as CSSProperties;

          return (
            <span
              key={idx}
              style={style}
              className={`w-[2.5px] rounded-full bg-[#D4AF37] transition-transform duration-200 ${
                isPlaying ? 'animate-eq-bar' : 'scale-y-[0.28]'
              }`}
            />
          );
        })}
      </span>

      {/* Clear Play/Pause icon */}
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFE4E8]/90 text-[#7A1C38]">
        {isPlaying ? (
          <Pause size={13} className="fill-[#7A1C38]" aria-hidden="true" />
        ) : (
          <Play size={13} className="ml-0.5 fill-[#7A1C38]" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
