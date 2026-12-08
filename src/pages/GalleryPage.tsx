import React, { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import {
  galleryPhotos,
  gallerySections,
  photoDriveUrl,
  photoSrc,
  type GalleryPhoto,
  type GallerySection,
} from '../data/gallery';

type Filter = 'all' | GallerySection;

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<number | null>(null);
  const [failed, setFailed] = useState<Set<string>>(new Set());

  const populated = useMemo(
    () => gallerySections.filter((s) => galleryPhotos.some((p) => p.section === s.key)),
    [],
  );
  const visible: GalleryPhoto[] = filter === 'all' ? galleryPhotos : galleryPhotos.filter((p) => p.section === filter);
  const activeSection = populated.find((s) => s.key === filter);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % visible.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + visible.length) % visible.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, visible.length]);

  const markFailed = (file: string) => setFailed((prev) => new Set(prev).add(file));
  const current = open !== null ? visible[open] : null;

  return (
    <>
      <PageMeta title="Gallery" description="Photographs from INDUSTRIX 2026, the national-level hackathon hosted by the ASME BSACIST Student Section." />
      <PageBanner
        code="GALLERY"
        title="INDUSTRIX 2026 in photographs"
        description="Moments from the national-level hackathon at the MS Block Seminar Hall, 12 November 2026."
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {populated.length > 1 ? (
            <div role="tablist" aria-label="Gallery sections" className="flex flex-wrap gap-2 border-b border-slate-200 pb-5">
              {[{ key: 'all' as Filter, label: `All photos (${galleryPhotos.length})` }, ...populated.map((s) => ({
                key: s.key,
                label: `${s.label} (${galleryPhotos.filter((p) => p.section === s.key).length})`,
              }))].map((s) => (
                <button
                  key={s.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === s.key}
                  onClick={() => setFilter(s.key as Filter)}
                  className={`rounded-sm border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    filter === s.key
                      ? 'border-[#0B192C] bg-[#0B192C] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          ) : null}
          {activeSection ? <p className="mt-4 text-sm text-slate-600">{activeSection.blurb}</p> : null}

          <ul className="mt-6 columns-2 gap-3 md:columns-3 lg:columns-4 [&>li]:mb-3">
            {visible.map((photo, i) => (
              <li key={photo.file} className="break-inside-avoid">
                {failed.has(photo.file) ? (
                  <a
                    href={photoDriveUrl(photo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex aspect-[4/3] items-center justify-center gap-2 rounded-sm border border-slate-200 bg-slate-50 p-4 text-center text-xs font-medium text-slate-600"
                  >
                    Open {photo.file} in Drive <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    className="block w-full overflow-hidden rounded-sm bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2"
                    aria-label={`Open photograph ${i + 1} of ${visible.length}`}
                  >
                    <img
                      src={photoSrc(photo, 640)}
                      alt={photo.caption}
                      loading="lazy"
                      onError={() => markFailed(photo.file)}
                      className="h-auto w-full transition-opacity hover:opacity-90"
                    />
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06101e]/95 p-4"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-sm border border-slate-600 p-2 text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          {visible.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((open! - 1 + visible.length) % visible.length);
                }}
                className="absolute left-3 rounded-sm border border-slate-600 p-2 text-white hover:bg-white/10"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((open! + 1) % visible.length);
                }}
                className="absolute right-3 rounded-sm border border-slate-600 p-2 text-white hover:bg-white/10"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          ) : null}
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={photoSrc(current, 1800)}
              alt={current.caption}
              className="max-h-[85vh] w-auto max-w-full rounded-sm object-contain"
            />
            <figcaption className="mt-2 flex items-center justify-between gap-4 text-xs text-slate-300">
              <span>{current.caption} ({open! + 1} / {visible.length})</span>
              <a href={photoDriveUrl(current)} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 hover:text-white">
                Original in Drive <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  );
};
