import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { galleryCategories } from '../data/gallery';
import { uiText } from '../data/translations';

export function PhotoGalleryBlock({ photos, showFilters = true, limit }) {
  const { pick } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered =
    selectedCategory === 'all'
      ? photos
      : photos.filter((item) => item.category === selectedCategory);

  const visiblePhotos = limit ? filtered.slice(0, limit) : filtered;

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const showPrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev > 0 ? prev - 1 : visiblePhotos.length - 1));
  };
  const showNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev < visiblePhotos.length - 1 ? prev + 1 : 0));
  };

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#0B192C] text-[#D4AF37] shadow-sm'
                  : 'bg-[#F5F6F8] text-[#172033] hover:bg-slate-200'
              }`}
            >
              {pick(cat.label)}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {visiblePhotos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => openLightbox(index)}
            className="group relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#F5F6F8] border border-slate-200 text-left cursor-pointer"
          >
            <img
              src={photo.image}
              alt={pick(photo.title)}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/85 via-[#0B192C]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4" />
            </div>
            <div className="absolute bottom-3 left-3 right-3">
              <p className="text-xs sm:text-sm font-semibold text-white line-clamp-2">
                {pick(photo.title)}
              </p>
            </div>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && visiblePhotos[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-[#0B192C]/92 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label={pick(uiText.buttons.close)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {visiblePhotos.length > 1 && (
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <div className="max-w-4xl w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black">
              <img
                src={visiblePhotos[lightboxIndex].image}
                alt={pick(visiblePhotos[lightboxIndex].title)}
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-center text-white font-semibold text-sm sm:text-base">
              {pick(visiblePhotos[lightboxIndex].title)}
            </p>
          </div>

          {visiblePhotos.length > 1 && (
            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
