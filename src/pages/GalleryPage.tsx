import React, { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink, ArrowDownUp } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import {
  galleryChapters,
  galleryTypeLabel,
  photoDriveUrl,
  photoSrc,
  type GalleryChapter,
  type GalleryPhoto,
  type GalleryType,
} from '../data/gallery';

type TypeFilter = 'all' | GalleryType;
type Order = 'newest' | 'oldest';
const COLLAPSED_COUNT = 9;

interface LightboxItem {
  photo: GalleryPhoto;
  chapter: GalleryChapter;
}

export const GalleryPage: React.FC = () => {
  const [type, setType] = useState<TypeFilter>('all');
  const [order, setOrder] = useState<Order>('newest');
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<number | null>(null);

  const chapters = useMemo(() => {
    const list = galleryChapters.filter((c) => type === 'all' || c.type === type);
    return [...list].sort((x, y) =>
      order === 'newest' ? y.date.localeCompare(x.date) : x.date.localeCompare(y.date),
    );
  }, [type, order]);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    galleryChapters.forEach((c) => {
      counts.all += c.photos.length;
      counts[c.type] = (counts[c.type] ?? 0) + c.photos.length;
    });
    return counts;
  }, []);

  const visibleChapters = chapters.map((c) => ({
    chapter: c,
    shown: expanded.has(c.id) ? c.photos : c.photos.slice(0, COLLAPSED_COUNT),
  }));

  const flat: LightboxItem[] = visibleChapters.flatMap(({ chapter, shown }) => shown.map((photo) => ({ photo, chapter })));
  const current = open !== null ? flat[open] : null;

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % flat.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + flat.length) % flat.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, flat.length]);

  const indexOf = (chapterId: string, photoId: string) =>
    flat.findIndex((f) => f.chapter.id === chapterId && f.photo.id === photoId);

  const chip = (key: TypeFilter, label: string) => (
    <button
      key={key}
      type="button"
      aria-pressed={type === key}
      onClick={() => setType(key)}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
        type === key
          ? 'border-[#0B192C] bg-[#0B192C] text-white'
          : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
      }`}
    >
      {label}
      <span className={`font-mono tabular-nums ${type === key ? 'text-slate-300' : 'text-slate-500'}`}>{typeCounts[key] ?? 0}</span>
    </button>
  );

  return (
    <>
      <PageMeta
        title="Gallery"
        description="Photographs from INDUSTRIX 2026 and from ASME BSACIST guest lectures, workshops and webinars since 2017."
      />
      <PageBanner
        code="GALLERY"
        title="Photographs, event by event"
        description="INDUSTRIX 2026 and the lectures, workshops and webinars the section has run since 2017–18, grouped by event."
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      {/* Controls */}
      <div className="sticky top-[72px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by event type">
            {chip('all', 'All')}
            {(Object.keys(galleryTypeLabel) as GalleryType[]).map((k) => chip(k, galleryTypeLabel[k]))}
          </div>
          <button
            type="button"
            onClick={() => setOrder((o) => (o === 'newest' ? 'oldest' : 'newest'))}
            className="inline-flex items-center gap-2 rounded-sm border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0B192C] hover:border-slate-500"
          >
            <ArrowDownUp className="h-3.5 w-3.5" aria-hidden="true" />
            {order === 'newest' ? 'Newest first' : 'Oldest first'}
          </button>
        </div>
      </div>

      <section className="bg-white py-10 sm:py-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[15rem_1fr] lg:px-8">
          {/* Chapter index */}
          <nav aria-label="Events in this gallery" className="hidden lg:block">
            <div className="sticky top-[140px]">
              <p className="text-xs font-semibold text-slate-500">Jump to an event</p>
              <ol className="mt-3 space-y-1 border-l border-slate-200">
                {chapters.map((c) => (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      className="-ml-px block border-l-2 border-transparent py-1.5 pl-3 text-sm leading-snug text-slate-600 hover:border-[#C8102E] hover:text-[#0B192C]"
                    >
                      <span className="block font-medium">{c.title}</span>
                      <span className="block text-xs text-slate-500">{c.displayDate} · {c.photos.length}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          {/* Chapters */}
          <div className="space-y-14">
            {visibleChapters.length === 0 ? <p className="text-slate-600">No events match this filter.</p> : null}
            {visibleChapters.map(({ chapter, shown }) => {
              const hidden = chapter.photos.length - shown.length;
              return (
                <section key={chapter.id} id={chapter.id} className="scroll-mt-40">
                  <header className="border-b border-slate-200 pb-3">
                    <p className="text-xs font-semibold text-[#C8102E]">
                      {galleryTypeLabel[chapter.type]} · {chapter.displayDate}
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-[#0B192C] sm:text-2xl">{chapter.title}</h2>
                    <p className="mt-1 max-w-2xl text-sm text-slate-600">{chapter.summary}</p>
                  </header>

                  <ul className="mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-3">
                    {shown.map((photo, i) => {
                      const feature = i === 0 && chapter.photos.length >= 4;
                      const key = `${chapter.id}:${photo.id}`;
                      return (
                        <li key={key} className={feature ? 'col-span-2 row-span-2' : ''}>
                          {failed.has(key) ? (
                            <a
                              href={photoDriveUrl(photo) ?? undefined}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex aspect-[4/3] h-full w-full items-center justify-center gap-2 rounded-sm border border-slate-200 bg-slate-50 p-3 text-center text-xs font-medium text-slate-600"
                            >
                              Open {photo.id} in Drive <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setOpen(indexOf(chapter.id, photo.id))}
                              className={`group relative block h-full w-full overflow-hidden rounded-sm ${
                                photo.fit === 'contain' ? 'bg-slate-900' : 'bg-slate-100'
                              }`}
                              aria-label={`Open: ${photo.caption ?? photo.alt}`}
                            >
                              <img
                                src={photoSrc(photo, feature ? 1100 : 640)}
                                alt={photo.alt}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                onError={() => setFailed((prev) => new Set(prev).add(key))}
                                className={`w-full ${feature ? 'aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[4/3]'} ${
                                  photo.fit === 'contain' ? 'object-contain' : 'object-cover'
                                }`}
                              />
                              {photo.caption ? (
                                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2.5 pb-2 pt-6 text-left text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                                  {photo.caption}
                                </span>
                              ) : null}
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  {hidden > 0 ? (
                    <button
                      type="button"
                      onClick={() => setExpanded((prev) => new Set(prev).add(chapter.id))}
                      className="mt-4 rounded-sm border border-slate-300 px-4 py-2 text-sm font-semibold text-[#0B192C] hover:border-slate-500"
                    >
                      Show all {chapter.photos.length} photos
                    </button>
                  ) : null}
                </section>
              );
            })}
          </div>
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
          {flat.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((open! - 1 + flat.length) % flat.length);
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
                  setOpen((open! + 1) % flat.length);
                }}
                className="absolute right-3 rounded-sm border border-slate-600 p-2 text-white hover:bg-white/10"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          ) : null}
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={photoSrc(current.photo, 1800)}
              alt={current.photo.alt}
              referrerPolicy="no-referrer"
              className="max-h-[80vh] w-auto max-w-full rounded-sm object-contain"
            />
            <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>
                <span className="font-semibold text-white">{current.chapter.title}</span>
                {current.photo.caption ? ` · ${current.photo.caption}` : ''}
              </span>
              {photoDriveUrl(current.photo) ? (
                <a href={photoDriveUrl(current.photo)!} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                  Original in Drive <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  );
};
