import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, Users, ChevronDown, Clock } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { industrixArchive } from '../data/events';
import { plannedEventNames } from '../data/plannedEvents';
import { pastEvents, pastEventTypeLabel } from '../data/pastEvents';
import { inaugurationPhoto, photoSrc } from '../data/gallery';

const summaryClass =
  'flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-[#125291] hover:text-[#0B192C] [&::-webkit-details-marker]:hidden';

export const EventsPage: React.FC = () => {
  const { event, inaugurationSchedule, trackFormats, evaluationCriteria, industryPartnersMentioned, problemStatements } =
    industrixArchive;
  const ibh = problemStatements.filter((p) => p.track === 'Industry-based Hackathon').length;
  const isbh = problemStatements.length - ibh;

  const pastByYear = Object.entries(
    [...pastEvents]
      .sort((x, y) => y.date.localeCompare(x.date))
      .reduce<Record<string, typeof pastEvents>>((acc, e) => {
        (acc[e.academicYear] ||= []).push(e);
        return acc;
      }, {}),
  ).sort((x, y) => y[0].localeCompare(x[0]));

  return (
    <>
      <PageMeta
        title="Events"
        description="INDUSTRIX 2026, earlier ASME BSACIST lectures, workshops and webinars by academic year, and what is coming next."
      />
      <PageBanner
        code="EVENTS"
        title="Events run by the section"
        description="The latest event first, earlier events by academic year, and what is coming next."
        breadcrumbs={[{ label: 'Events' }]}
      />

      {/* Recently completed */}
      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader code="RECENTLY COMPLETED" title="Latest event" />

          <article className="mt-6 overflow-hidden rounded-sm border border-slate-200">
            <div className="grid md:grid-cols-5">
              <div className="md:col-span-2">
                <img
                  src={photoSrc(inaugurationPhoto, 900)}
                  alt="Inauguration session of INDUSTRIX 2026"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] h-full w-full bg-slate-100 object-cover"
                />
              </div>
              <div className="p-6 md:col-span-3 sm:p-7">
                <OptimizedPicture
                  avifSrc="/assets/optimized/industrix-wordmark.avif"
                  webpSrc="/assets/optimized/industrix-wordmark.webp"
                  fallbackSrc="/assets/events/industrix/industrix logo (1).png"
                  alt="INDUSTRIX"
                  width={1200}
                  height={191}
                  imgClassName="h-9 w-auto"
                />
                <p className="mt-4 text-xs font-semibold text-[#C8102E]">
                  Academic year 2026-27 · Completed
                </p>
                <h2 className="mt-1 text-xl font-bold leading-snug text-[#0B192C] sm:text-2xl">
                  {event.title}: {event.subtitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  A national-level, industry-collaborated hackathon run by student members in two tracks, working on
                  real problem statements from industry.
                </p>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                  <div className="flex gap-2">
                    <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E]" aria-hidden="true" />
                    <div>
                      <dt className="sr-only">Date</dt>
                      <dd className="font-semibold text-[#0B192C]">{event.displayDate}</dd>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E]" aria-hidden="true" />
                    <div>
                      <dt className="sr-only">Venue</dt>
                      <dd className="font-semibold text-[#0B192C]">MS Block Seminar Hall</dd>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E]" aria-hidden="true" />
                    <div>
                      <dt className="sr-only">Participation</dt>
                      <dd className="font-semibold text-[#0B192C]">100+ participants</dd>
                    </div>
                  </div>
                </dl>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link to="/gallery#industrix-2026" className="text-sm font-semibold text-[#125291] hover:underline">
                    View photographs
                  </Link>
                </div>
              </div>
            </div>

            <details className="group border-t border-slate-200 bg-slate-50">
              <summary className={`${summaryClass} px-6 py-4 sm:px-7`}>
                Full event details: tracks, programme, scoring and partners
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="space-y-10 px-6 pb-8 pt-2 sm:px-7">
                <p className="max-w-3xl text-sm leading-relaxed text-slate-600">{event.summary}</p>

                <div>
                  <h3 className="text-base font-bold text-[#0B192C]">
                    Two tracks, {problemStatements.length} problem statements
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {ibh} industry problems and {isbh} occupational safety problems.
                  </p>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    {trackFormats.map((t) => (
                      <div key={t.name} className="rounded-sm border border-slate-200 bg-white p-5">
                        <h4 className="font-bold text-[#0B192C]">{t.name}</h4>
                        <p className="mt-1 text-xs font-medium text-[#125291]">Submission: {t.format}</p>
                        <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                          {t.requirements.map((r) => (
                            <li key={r} className="flex gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C8102E]" aria-hidden="true" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-10 lg:grid-cols-2">
                  <div>
                    <h3 className="text-base font-bold text-[#0B192C]">Opening session programme</h3>
                    <ol className="mt-3 divide-y divide-slate-200 border-y border-slate-200 bg-white">
                      {inaugurationSchedule.map((s) => (
                        <li key={s.sNo} className="grid grid-cols-[6.5rem_1fr] gap-4 px-3 py-2.5 text-sm">
                          <span className="font-mono text-xs tabular-nums text-slate-500">{s.time}</span>
                          <span>
                            <span className="font-semibold text-[#0B192C]">{s.program}</span>
                            <span className="block text-slate-600">
                              {s.personInCharge}
                              {s.designation && s.designation !== 'Event Program Schedule' ? `, ${s.designation}` : ''}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B192C]">How teams were scored (100 marks)</h3>
                    <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200 bg-white">
                      {evaluationCriteria.map((c) => (
                        <li key={c.sNo} className="grid grid-cols-[1fr_auto] gap-4 px-3 py-2.5 text-sm">
                          <span className="text-slate-700">{c.criteria}</span>
                          <span className="font-mono font-semibold tabular-nums text-[#0B192C]">{c.maxMarks}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#0B192C]">Companies behind the problem statements</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {industryPartnersMentioned.map((p) => (
                      <li key={p.name} className="rounded-sm border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-[#0B192C]">
                        {p.name.replace(/ \(.*\)/, '')}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          </article>
        </div>
      </section>

      {/* Earlier events */}
      <section className="bg-slate-50 py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="COMPLETED EVENTS"
            title="Earlier events by academic year"
            description="Select an event to open its details."
          />
          <div className="mt-8 space-y-10">
            {pastByYear.map(([year, items]) => (
              <div key={year}>
                <h3 className="font-display text-lg font-bold text-[#0B192C]">Academic year {year}</h3>
                <ul className="mt-3 space-y-2.5">
                  {items.map((e) => (
                    <li key={e.id}>
                      <details className="group rounded-sm border border-slate-200 bg-white">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-4 py-3.5 [&::-webkit-details-marker]:hidden">
                          <span>
                            <span className="block text-xs font-semibold text-[#125291]">
                              {pastEventTypeLabel[e.type]} · {e.displayDate}
                            </span>
                            <span className="mt-0.5 block font-bold leading-snug text-[#0B192C]">{e.title}</span>
                          </span>
                          <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <div className="border-t border-slate-200 px-4 pb-5 pt-4">
                          <p className="text-sm leading-relaxed text-slate-600">{e.summary}</p>
                          <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-[auto_1fr]">
                            <dt className="font-semibold text-slate-700">Mode</dt>
                            <dd className="text-slate-600">{e.mode}</dd>
                            {e.speaker ? (<><dt className="font-semibold text-slate-700">Speaker</dt><dd className="text-slate-600">{e.speaker}</dd></>) : null}
                            {e.partner ? (<><dt className="font-semibold text-slate-700">In association with</dt><dd className="text-slate-600">{e.partner}</dd></>) : null}
                            {e.venue ? (<><dt className="font-semibold text-slate-700">Venue</dt><dd className="text-slate-600">{e.venue}</dd></>) : null}
                            {e.attendance ? (<><dt className="font-semibold text-slate-700">Attended by</dt><dd className="text-slate-600">{e.attendance}</dd></>) : null}
                          </dl>
                          {e.galleryId ? (
                            <Link to={`/gallery#${e.galleryId}`} className="mt-3 inline-block text-sm font-semibold text-[#125291] hover:underline">
                              View photographs
                            </Link>
                          ) : null}
                        </div>
                      </details>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming */}
      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader code="UPCOMING" title="What is coming next" />

          <div className="mt-6 rounded-sm border border-dashed border-slate-300 bg-slate-50 p-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Next up
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#0B192C]">Guest Lecture</h3>
            <p className="mt-1 text-sm text-slate-600">
              The section is planning its next guest lecture. Speaker, topic, date and venue will be updated soon.
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-base font-bold text-[#0B192C]">Planned for later</h3>
            <p className="mt-1 text-sm text-slate-600">
              These competitions will be planned later. Details will be shared once each one is scheduled.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {plannedEventNames.map((n) => (
                <li key={n} className="rounded-sm border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-[#0B192C]">
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};
