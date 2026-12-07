import React, { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { GalleryCategory, GalleryItem, galleryCategories } from '../data/gallery';
import { OptimizedPicture } from './OptimizedPicture';
import { MediaPlaceholder } from './MediaPlaceholder';

interface GalleryGridProps {
  items: GalleryItem[];
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({ items }) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === 'all'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const activeCategoryMeta = galleryCategories.find((c) => c.key === selectedCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <div>
      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Gallery categories"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-5"
      >
        {galleryCategories.map((cat) => {
          const count =
            cat.key === 'all' ? items.length : items.filter((i) => i.category === cat.key).length;
          const isSelected = selectedCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(cat.key)}
              className={`inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-semibold transition-colors ${
                isSelected
                  ? 'border-[#0B192C] bg-[#0B192C] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-[#0B192C]'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`rounded-sm px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                  isSelected ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid or honest empty state */}
      {filteredItems.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-sm border border-slate-200 bg-white transition-colors hover:border-[#0B192C]"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="relative block w-full overflow-hidden bg-slate-100 aspect-[4/3] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
                aria-label={`Inspect ${item.title} in full view`}
              >
                <OptimizedPicture
                  avifSrc={item.avifSrc}
                  webpSrc={item.webpSrc}
                  fallbackSrc={item.fallbackSrc}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  objectPosition={item.objectPosition}
                  imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-sm bg-[#0B192C]/85 px-2.5 py-1 font-mono text-[11px] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  Inspect
                </span>
              </button>

              <figcaption className="p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  <span>{item.category}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="mt-1.5 text-base font-bold text-[#0B192C]">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <MediaPlaceholder
            code={`GALLERY // ${selectedCategory.toUpperCase()}`}
            title={`No approved ${activeCategoryMeta?.label.toLowerCase() ?? 'category'} photographs added yet`}
            description="Approved high-resolution photographs for this category will appear here once reviewed against the Photo Intake Checklist and registered in src/data/gallery.ts."
            folderHint={activeCategoryMeta?.folderHint ?? 'public/assets/'}
            aspectClass="min-h-[260px]"
          />
        </div>
      )}

      {/* Lightbox modal */}
      {lightboxItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full overflow-hidden rounded-sm border border-slate-700 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                  {lightboxItem.category} • {lightboxItem.date}
                </span>
                <h3 className="text-base font-bold text-[#0B192C]">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="rounded-sm border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 hover:text-[#0B192C]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-slate-900 flex items-center justify-center max-h-[75vh] overflow-hidden">
              <OptimizedPicture
                avifSrc={lightboxItem.avifSrc}
                webpSrc={lightboxItem.webpSrc}
                fallbackSrc={lightboxItem.fallbackSrc}
                alt={lightboxItem.alt}
                width={lightboxItem.width}
                height={lightboxItem.height}
                loading="eager"
                imgClassName="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-600">
              {lightboxItem.caption}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
