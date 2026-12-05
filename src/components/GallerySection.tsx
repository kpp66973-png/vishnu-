import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/pujaData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activePhoto =
    lightboxIndex !== null && GALLERY_PHOTOS[lightboxIndex]
      ? GALLERY_PHOTOS[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section
      id="gallery"
      aria-label="Gallery"
      className="bg-[#FAF7F2] py-14 lg:py-20 border-b border-[#E5DCCB]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <h2 className="mb-8 text-3xl sm:text-4xl font-bold text-[#240E08] text-balance">
          Trimbakeshwar Puja Gallery
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_PHOTOS.map((photo, index) => {
            const isHeroTile = index === 0;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={photo.alt}
                className={`group relative w-full overflow-hidden rounded-xl border border-[#E5DCCB] bg-[#240E08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E3B16] ${
                  isHeroTile
                    ? 'sm:col-span-2 lg:col-span-3 aspect-[16/9] lg:aspect-[21/9]'
                    : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  fallbackLabel=""
                />
              </button>
            );
          })}
        </div>
      </div>

      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#140704]/90 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close"
            className="absolute top-4 right-4 z-10 w-11 h-11 inline-flex items-center justify-center rounded-full bg-[#1F0B06]/85 text-[#FAF7F2] border border-[#E5B552]/40 hover:bg-[#35140D] transition-colors focus-visible:outline-2 focus-visible:outline-[#E5B552]"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
              );
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 z-10 w-11 h-11 inline-flex items-center justify-center rounded-full bg-[#1F0B06]/85 text-[#FAF7F2] border border-[#E5B552]/40 hover:bg-[#35140D] transition-colors focus-visible:outline-2 focus-visible:outline-[#E5B552]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="max-w-5xl max-h-[85vh] overflow-hidden rounded-xl border border-[#E5B552]/30 bg-[#140704] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <ResilientImage
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[85vh] w-auto max-w-full object-contain"
              fallbackLabel=""
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 z-10 w-11 h-11 inline-flex items-center justify-center rounded-full bg-[#1F0B06]/85 text-[#FAF7F2] border border-[#E5B552]/40 hover:bg-[#35140D] transition-colors focus-visible:outline-2 focus-visible:outline-[#E5B552]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
