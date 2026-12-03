import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from '../data/pujaData';
import { ResilientImage } from './ResilientImage';

const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'temple', label: 'Temple & Darshan' },
  { id: 'ceremony', label: 'Puja Ceremonies' },
  { id: 'offerings', label: 'Nag & Kalash Offerings' },
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos: GalleryPhoto[] =
    activeFilter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeFilter);

  const activePhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const handleFilterChange = (category: GalleryCategory) => {
    setActiveFilter(category);
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="bg-[#F3ECE0] py-16 lg:py-24 border-b border-[#E5DCCB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9E3B16]">
              Photo Gallery · पूजा एवं त्र्यंबकेश्वर दर्शन
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#240E08] text-balance">
              Trimbakeshwar Puja &amp; Temple Gallery
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE0CE] rounded-lg self-start md:self-auto"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E3B16] ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#240E08] shadow-xs'
                      : 'text-[#5C473E] hover:text-[#240E08]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPhotos.map((photo, index) => (
            <article
              key={photo.id}
              className="group bg-[#FFFFFF] rounded-xl border border-[#E5DCCB] overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View full photo: ${photo.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#240E08] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E5B552]"
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  fallbackLabel={photo.title}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#190804]/75 text-[#FAF7F2] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#7A5E52] tabular-nums">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{photo.categoryLabel}</span>
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#240E08]">
                    {photo.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A3830]">{photo.caption}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#140704]/88 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#1F0B06] text-[#FAF7F2] rounded-xl border border-[#E5B552]/30 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs text-[#F5D084] tabular-nums">
                  <span>
                    {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredPhotos.length).padStart(2, '0')}
                  </span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{activePhoto.categoryLabel}</span>
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="font-display text-lg font-bold text-[#FFF6E5] truncate"
                >
                  {activePhoto.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#EFE3D0] hover:bg-white/10 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#E5B552]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#140704] flex items-center justify-center max-h-[70vh]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain"
                fallbackLabel={activePhoto.title}
              />
            </div>

            <div className="px-5 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#E3D3BD]">{activePhoto.caption}</p>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredPhotos.length) %
                        filteredPhotos.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex items-center justify-center gap-1.5 min-h-10 px-3.5 py-2 rounded-md border border-[#E5B552]/40 text-xs font-semibold text-[#FAF7F2] hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                  }
                  aria-label="Next photo"
                  className="inline-flex items-center justify-center gap-1.5 min-h-10 px-3.5 py-2 rounded-md bg-[#E5B552] text-xs font-semibold text-[#240E08] hover:bg-[#F0C86E] transition-colors whitespace-nowrap"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
