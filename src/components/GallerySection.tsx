import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from '../data/gallery';
import { GalleryArtwork } from './GalleryArtwork';

interface GallerySectionProps {
  onRequestSimilar: (item: GalleryItem) => void;
}

export function GallerySection({ onRequestSimilar }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const activeIndex = activeItem
    ? filteredItems.findIndex((item) => item.id === activeItem.id)
    : -1;

  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveItem(null);
      } else if (event.key === 'ArrowRight' && filteredItems.length > 1) {
        const nextIdx = (activeIndex + 1) % filteredItems.length;
        setActiveItem(filteredItems[nextIdx]);
      } else if (event.key === 'ArrowLeft' && filteredItems.length > 1) {
        const prevIdx = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
        setActiveItem(filteredItems[prevIdx]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeItem, activeIndex, filteredItems]);

  return (
    <section id="gallery" className="bg-white border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-blue-600 mb-2">Design Gallery</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Selected print, identity &amp; social media work.
            </h2>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter gallery by design category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200/80 self-start lg:self-auto"
          >
            {galleryCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dribbble-style 3-column visual grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className="group text-left bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50 border-b border-slate-200">
                <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
                  <GalleryArtwork item={item} />
                </div>
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors flex items-end justify-end p-3">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/95 text-slate-900 text-xs font-medium shadow-xs">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Preview
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  <span>{item.category}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{item.deliverable}</span>
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Preview Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-4xl w-full overflow-hidden shadow-xl flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal top bar */}
            <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  <span>{activeItem.category}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{activeItem.client}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="tabular-nums">{activeItem.year}</span>
                </p>
                <h3
                  id="lightbox-title"
                  className="text-base sm:text-lg font-bold text-slate-900 truncate mt-0.5"
                >
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous design"
                      onClick={() => {
                        const prevIdx =
                          (activeIndex - 1 + filteredItems.length) % filteredItems.length;
                        setActiveItem(filteredItems[prevIdx]);
                      }}
                      className="w-9 h-9 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next design"
                      onClick={() => {
                        const nextIdx = (activeIndex + 1) % filteredItems.length;
                        setActiveItem(filteredItems[nextIdx]);
                      }}
                      className="w-9 h-9 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => setActiveItem(null)}
                  className="w-9 h-9 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Lightbox media stage */}
            <div className="overflow-y-auto flex-1 bg-slate-50">
              <div className="w-full flex items-center justify-center">
                <GalleryArtwork item={activeItem} expanded />
              </div>
            </div>

            {/* Modal footer info + Request Similar Design action */}
            <div className="px-5 sm:px-6 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-slate-900">{activeItem.deliverable}</p>
                <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                  {activeItem.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const chosen = activeItem;
                  setActiveItem(null);
                  onRequestSimilar(chosen);
                }}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request Similar Design
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
