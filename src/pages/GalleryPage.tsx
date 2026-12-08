import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { galleryEvents, photoDriveUrl, photoSrc, type GalleryEvent } from '../data/gallery';

const byDateDesc = (a: GalleryEvent, b: GalleryEvent) => b.date.localeCompare(a.date);

export const GalleryPage: React.FC = () => {
  const { hash } = useLocation();

  const years = useMemo(() => {
    const map = new Map<string, GalleryEvent[]>();
    [...galleryEvents].sort(byDateDesc).forEach((e) => {
      map.set(e.academicYear, [...(map.get(e.academicYear) ?? []), e]);
    });
    return [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, []);

  const initial = () => {
    const wanted = decodeURIComponent(hash.slice(1));
    return galleryEvents.find((e) => e.id === wanted)?.id ?? years[0][1][0].id;
  };
  const [selectedId, setSelectedId] = useState<string>(initial);
  const [open, setOpen] = useState<number | null>(null);
  const [failed, setFailed] = useState<Set<string>>(new Set());

  // follow links such as /gallery#drone-ansys-2023
  useEffect(() => {
    const wanted = decodeURIComponent(hash.slice(1));
    if (galleryEvents.some((e) => e.id === wanted)) setSelectedId(wanted);
  }, [hash]);

  const selected = galleryEvents.find((e) => e.id === selectedId)!;
  const yearEvents = years.find(([y]) => y === selected.academicYear)![1];
  const photos = selected.photos;
  const current = open !== null ? photos[open] : null;

  const choose = (id: string) => {
    setSelectedId(id);
    setOpen(null);
    window.history.replaceState(null, '', `#${id}`);
  };

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, photos.length]);

  const cover = (e: GalleryEvent) => e.photos.find((p) => p.fit !== 'contain') ?? e.photos[0];
  const markFailed = (key: string) => setFailed((prev) => new Set(prev).add(key));

  return (
    <>
      <PageMeta
        title="Gallery"
        description="Photographs from INDUSTRIX 2026 and from ASME BSACIST guest lectures, workshops and webinars, organised by academic year."
      />
      <PageBanner
        code="GALLERY"
        title="Photographs by academic year and event"
        description="Pick an academic year, then an event, to see its photographs."
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 1. Academic year */}
          <div>
            <p className="text-xs font-semibold text-slate-500">Academic year</p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Academic year">
              {years.map(([year, evs]) => {
                const active = year === selected.academicYear;
                return (
                  <button
                    key={year}
                    type="button"
                    aria-pressed={active}
                    onClick={() => choose(evs[0].id)}
                    className={`rounded-sm border px-4 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? 'border-[#0B192C] bg-[#0B192C] text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
                    }`}
                  >
                    {year}
                    <span className={`ml-2 font-mono text-xs ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                      {evs.length} {evs.length === 1 ? 'event' : 'events'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Event */}
          <div className="mt-8">
            <p className="text-xs font-semibold text-slate-500">Events in {selected.academicYear}</p>
            <ul className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {yearEvents.map((e) => {
                const active = e.id === selected.id;
                const c = cover(e);
                const key = `cover:${e.id}`;
                return (
                  <li key={e.id}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => choose(e.id)}
                      className={`flex w-full items-stretch gap-3 rounded-sm border p-2 text-left transition-colors ${
                        active ? 'border-[#C8102E] bg-red-50/40' : 'border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <span className="h-20 w-24 shrink-0 overflow-hidden rounded-sm bg-slate-200">
                        {failed.has(key) ? null : (
                          <img
                            src={photoSrc(c, 320)}
                            alt=""
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() => markFailed(key)}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </span>
                      <span className="min-w-0 py-0.5">
                        <span className="block text-sm font-bold leading-snug text-[#0B192C]">{e.title}</span>
                        <span className="mt-1 block text-xs text-slate-500">
                          {e.displayDate} · {e.photos.length} {e.photos.length === 1 ? 'photo' : 'photos'}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* 3. Photos */}
          <div id={selected.id} className="mt-10 scroll-mt-28 border-t border-slate-200 pt-8">
            <p className="text-xs font-semibold text-[#C8102E]">
              {selected.academicYear} · {selected.displayDate}
            </p>
            <h2 className="mt-1 text-xl font-bold text-[#0B192C] sm:text-2xl">{selected.title}</h2>
            <p className="mt-1 max-w-3xl text-sm text-slate-600">{selected.summary}</p>

            <ul className="mt-6 grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-4">
              {photos.map((photo, i) => {
                const key = `${selected.id}:${photo.id}`;
                return (
                  <li key={key}>
                    {failed.has(key) ? (
                      <a
                        href={photoDriveUrl(photo) ?? undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex aspect-[4/3] w-full items-center justify-center gap-2 rounded-sm border border-slate-200 bg-slate-50 p-3 text-center text-xs font-medium text-slate-600"
                      >
                        Open {photo.id} in Drive <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setOpen(i)}
                        className={`group relative block w-full overflow-hidden rounded-sm ${
                          photo.fit === 'contain' ? 'bg-slate-900' : 'bg-slate-100'
                        }`}
                        aria-label={`Open: ${photo.caption ?? photo.alt}`}
                      >
                        <img
                          src={photoSrc(photo, 640)}
                          alt={photo.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => markFailed(key)}
                          className={`aspect-[4/3] w-full ${photo.fit === 'contain' ? 'object-contain' : 'object-cover'}`}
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
          {photos.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((open! - 1 + photos.length) % photos.length);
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
                  setOpen((open! + 1) % photos.length);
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
              alt={current.alt}
              referrerPolicy="no-referrer"
              className="max-h-[80vh] w-auto max-w-full rounded-sm object-contain"
            />
            <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>
                <span className="font-semibold text-white">{selected.title}</span>
                {current.caption ? ` · ${current.caption}` : ''} · {open! + 1} / {photos.length}
              </span>
              {photoDriveUrl(current) ? (
                <a href={photoDriveUrl(current)!} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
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
