import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, Users } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { industrixArchive } from '../data/events';
import { plannedEvents } from '../data/plannedEvents';
import { pastEvents, pastEventTypeLabel } from '../data/pastEvents';
import { inaugurationPhoto, photoSrc } from '../data/gallery';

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
        description="INDUSTRIX 2026, our national-level hackathon with 100+ participants, and the technical competitions planned by the ASME BSACIST Student Section."
      />
      <PageBanner
        code="EVENTS"
        title="Events run by the section"
        description="Our national hackathon, the competitions we are planning, and the archive of lectures, workshops and webinars since 2017."
        breadcrumbs={[{ label: 'Events' }]}
      />

      {/* INDUSTRIX */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-slate-200 bg-slate-50 p-6 sm:p-10">
            <OptimizedPicture
              avifSrc="/assets/optimized/industrix-wordmark.avif"
              webpSrc="/assets/optimized/industrix-wordmark.webp"
              fallbackSrc="/assets/events/industrix/industrix logo (1).png"
              alt="INDUSTRIX, the industry collaborated national-level hackathon"
              width={1200}
              height={191}
              loading="eager"
              imgClassName="h-auto w-full max-w-2xl"
            />
            <p className="mt-3 inline-block rounded-sm bg-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700">
              Completed
            </p>
            <h2 className="mt-4 text-2xl font-bold text-[#0B192C] sm:text-3xl">{event.title}: {event.subtitle}</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">{event.summary}</p>

            <dl className="mt-8 grid gap-6 sm:grid-cols-3">
              <div className="flex gap-3">
                <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-slate-500">Date</dt>
                  <dd className="font-semibold text-[#0B192C]">{event.displayDate}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-slate-500">Venue</dt>
                  <dd className="font-semibold text-[#0B192C]">Seminar Hall, MS Block, 3rd Floor, BSACIST</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-slate-500">Participation</dt>
                  <dd className="font-semibold text-[#0B192C]">100+ participants registered and completed</dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Tracks */}
          <div className="mt-14">
            <SectionHeader
              code="TRACKS"
              title="Two tracks, twenty problem statements"
              description={`${ibh} industry problems and ${isbh} occupational safety problems, each answered with a structured submission.`}
            />
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {trackFormats.map((t) => (
                <article key={t.name} className="rounded-sm border border-slate-200 p-6">
                  <h3 className="text-lg font-bold text-[#0B192C]">{t.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#125291]">Submission: {t.format}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600">
                    {t.requirements.map((r) => (
                      <li key={r} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C8102E]" aria-hidden="true" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Inauguration */}
          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeader code="INAUGURATION" title="Opening session programme" />
              <figure className="mt-6">
                <img
                  src={photoSrc(inaugurationPhoto, 1100)}
                  alt="Inauguration session of INDUSTRIX 2026"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full rounded-sm bg-slate-100 object-cover"
                />
                <figcaption className="mt-2 text-xs text-slate-500">
                  Inauguration session, INDUSTRIX 2026.{' '}
                  <Link to="/gallery#industrix-inauguration" className="font-semibold text-[#125291] hover:underline">
                    See it in the gallery
                  </Link>
                </figcaption>
              </figure>
              <ol className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                {inaugurationSchedule.map((s) => (
                  <li key={s.sNo} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 text-sm">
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
              <SectionHeader code="JUDGING" title="How teams were scored" description="A 100-mark rubric." />
              <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                {evaluationCriteria.map((c) => (
                  <li key={c.sNo} className="grid grid-cols-[1fr_auto] gap-4 py-3 text-sm">
                    <span className="text-slate-700">{c.criteria}</span>
                    <span className="font-mono tabular-nums font-semibold text-[#0B192C]">{c.maxMarks}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Partners */}
          <div className="mt-14">
            <SectionHeader code="INDUSTRY" title="Companies behind the problem statements" />
            <ul className="mt-6 flex flex-wrap gap-3">
              {industryPartnersMentioned.map((p) => (
                <li key={p.name} className="rounded-sm border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#0B192C]">
                  {p.name.replace(/ \(.*\)/, '')}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-600">
              See the day in pictures in the <Link to="/gallery" className="font-semibold text-[#125291] underline-offset-2 hover:underline">gallery</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Planned */}
      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="NEXT"
            title="Planned competitions"
            description="Each competition is tied to an ASME technical division. Dates will be announced on the Updates page."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {plannedEvents.map((e) => (
              <article key={e.name} className="flex flex-col rounded-sm border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold text-[#125291]">{e.aoi}</p>
                <h3 className="mt-1 text-lg font-bold text-[#0B192C]">{e.name}</h3>
                <p className="text-xs text-slate-500">{e.stream}</p>
                <ul className="mt-3 flex-1 space-y-1.5 text-sm text-slate-600">
                  {e.rounds.map((r, i) => (
                    <li key={r}>
                      <span className="font-semibold text-slate-700">Round {i + 1}:</span> {r}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs font-semibold text-amber-700">Date to be announced</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Archive */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="ARCHIVE"
            title="Past events, 2017 to 2023"
            description="Lectures, workshops and webinars organised by the ASME student section, newest first. Details are from the department's activity reports."
          />
          <div className="mt-10 space-y-12">
            {pastByYear.map(([year, items]) => (
              <div key={year}>
                <h3 className="font-display text-lg font-bold text-[#0B192C]">Academic year {year}</h3>
                <ol className="mt-4 space-y-5 border-l-2 border-slate-200 pl-6">
                  {items.map((e) => (
                    <li key={e.id} className="relative">
                      <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-[#C8102E] bg-white" aria-hidden="true" />
                      <article className="rounded-sm border border-slate-200 p-5">
                        <p className="text-xs font-semibold text-[#125291]">
                          {pastEventTypeLabel[e.type]} · {e.mode} · {e.displayDate}
                        </p>
                        <h4 className="mt-1 text-lg font-bold leading-snug text-[#0B192C]">{e.title}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{e.summary}</p>
                        <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-[auto_1fr]">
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
                      </article>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
