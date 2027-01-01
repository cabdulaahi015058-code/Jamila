import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/keepsakeData';
import { RomanticPhotoFrame } from './RomanticPhotoFrame';

export function PhotoGallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePhoto: GalleryPhoto | null =
    activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  };

  return (
    <section
      id="sawirro"
      className="relative px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-14 flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-10 bg-[#D4AF37]/70" aria-hidden="true" />
            <span className="font-serif-soft text-sm font-semibold tracking-[0.14em] text-[#7A1C38]">
              Xasuus &amp; Qurux
            </span>
            <span className="h-px w-10 bg-[#D4AF37]/70" aria-hidden="true" />
          </div>
          <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-[#7A1C38] sm:text-4xl">
            Sawirrada Quruxda Badan
          </h2>
          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#6E3B4B]">
            Taabo sawir kasta si aad u furto oo aad u aragto erayo qaas ah oo ku
            saabsan quruxdaada.
          </p>
        </div>

        {/* Luxury Polaroid Gallery Grid */}
        <div
          className={`mx-auto grid gap-8 sm:gap-9 ${
            GALLERY_PHOTOS.length === 2
              ? 'max-w-3xl grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
          }`}
        >
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Fur sawirka: ${photo.caption}`}
              className={`group flex cursor-pointer flex-col rounded-[22px] bg-white p-3.5 pb-6 text-left shadow-[0_20px_48px_-22px_rgba(122,28,56,0.22),0_4px_14px_-6px_rgba(212,175,55,0.2)] ring-1 ring-[#D4AF37]/30 transition-all duration-300 ease-out hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_28px_60px_-20px_rgba(122,28,56,0.3),0_0_24px_-4px_rgba(212,175,55,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF0F5] ${photo.frameRotation}`}
            >
              {/* Photo surface */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[14px]">
                <RomanticPhotoFrame
                  src={photo.src}
                  alt={photo.alt}
                  monogram={photo.romanNumeral}
                  fallbackTitle="Jamila"
                  fallbackSubtitle={photo.subtitle.split('·')[1]?.trim() || 'Reer Burco'}
                  className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  shimmer={true}
                />
              </div>

              {/* Polaroid caption area */}
              <div className="mt-4 flex flex-col items-center px-2 text-center">
                <p className="font-script text-[24px] leading-snug text-[#7A1C38]">
                  {photo.caption}
                </p>
                <span className="mt-1 font-serif-soft text-[13px] tracking-wide text-[#6E3B4B]">
                  {photo.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Dreamy Full-Screen Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2E0B16]/82 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="animate-modal-in relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-[26px] bg-[#FFF8FA] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.55)] ring-1 ring-[#D4AF37]/45 md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Xir sawirka"
              className="absolute top-3.5 right-3.5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#7A1C38] shadow-md ring-1 ring-[#D4AF37]/40 transition-colors hover:bg-[#7A1C38] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <X size={20} aria-hidden="true" />
            </button>

            {/* Lightbox Photo */}
            <div className="relative aspect-[4/5] w-full shrink-0 bg-[#FCE6EC] md:aspect-auto md:w-[54%]">
              <RomanticPhotoFrame
                src={activePhoto.src}
                alt={activePhoto.alt}
                monogram={activePhoto.romanNumeral}
                fallbackTitle="Jamila"
                fallbackSubtitle={activePhoto.subtitle.split('·')[1]?.trim() || 'Reer Burco'}
                className="h-full min-h-[260px] w-full"
                shimmer={false}
              />
            </div>

            {/* Romantic Quote Panel */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="font-serif-soft text-sm tracking-[0.14em] text-[#6E3B4B] tabular-nums">
                  {activeIndex + 1} / {GALLERY_PHOTOS.length} · Reer Burco
                </p>
                <h3 className="font-script mt-3 text-3xl leading-tight text-[#7A1C38] sm:text-[34px]">
                  {activePhoto.caption}
                </h3>
                <div className="my-5 h-px w-14 bg-[#D4AF37]/65" />
                <p className="font-serif-soft text-[20px] italic leading-[1.68] text-[#431826]">
                  “{activePhoto.quote}”
                </p>
              </div>

              {/* Navigation controls */}
              <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#D4AF37]/25 pt-5">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-white px-4 text-sm font-medium text-[#7A1C38] transition-colors hover:bg-[#FFE4E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] whitespace-nowrap shrink-0"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  <span>Hore</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#7A1C38] px-4 text-sm font-medium text-white transition-colors hover:bg-[#64162D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] whitespace-nowrap shrink-0"
                >
                  <span>Xiga</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
