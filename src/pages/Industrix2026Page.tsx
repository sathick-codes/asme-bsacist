import React, { useState } from 'react';
import { Calendar, MapPin, Award, Clock, FileText, AlertCircle } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { ButtonLink } from '../components/ButtonLink';
import { industrixArchive } from '../data/events';

type TrackFilter = 'all' | 'Industry-based Hackathon' | 'Industrial Safety-based Hackathon';

export const Industrix2026Page: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('all');
  const {
    event,
    submissionDeadline,
    inaugurationSchedule,
    trackFormats,
    evaluationCriteria,
    industryPartnersMentioned,
    problemStatements,
  } = industrixArchive;

  const filteredStatements =
    selectedTrack === 'all'
      ? problemStatements
      : problemStatements.filter((ps) => ps.track === selectedTrack);

  return (
    <>
      <PageMeta
        title="INDUSTRIX 2026 Archive"
        description="Event archive for INDUSTRIX 2026, the industry-collaborated national-level hackathon held on 12 November 2026 at B.S. Abdur Rahman Crescent Institute of Science and Technology."
      />

      <PageBanner
        code="EVENT ARCHIVE // 12 NOVEMBER 2026"
        badge="Completed • Past Event"
        title="INDUSTRIX 2026"
        description="Industry-Collaborated National-Level Hackathon conducted by the ASME BSACIST Student Section in association with the Department of Mechanical Engineering."
        breadcrumbs={[{ label: 'Events', to: '/events' }, { label: 'INDUSTRIX 2026' }]}
      />

      {/* Event Summary + Official Wordmark */}
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-sm border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <OptimizedPicture
                avifSrc="/assets/optimized/industrix-emblem.avif"
                webpSrc="/assets/optimized/industrix-emblem.webp"
                fallbackSrc="/assets/events/industrix/industrix logo png.png"
                alt="INDUSTRIX 2026 official event emblem"
                width={900}
                height={900}
                loading="eager"
                imgClassName="max-h-64 w-auto object-contain"
              />
              <div className="mt-5 w-full border-t border-slate-200 pt-4">
                <OptimizedPicture
                  avifSrc="/assets/optimized/industrix-wordmark.avif"
                  webpSrc="/assets/optimized/industrix-wordmark.webp"
                  fallbackSrc="/assets/events/industrix/industrix logo (1).png"
                  alt="INDUSTRIX — The Industry Collaborated National-Level Hackathon"
                  width={1200}
                  height={191}
                  loading="lazy"
                  imgClassName="w-full h-auto object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block rounded-sm border border-slate-300 bg-slate-100 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
                Archive Record • Held 12 November 2026
              </span>
              <h2 className="text-2xl font-bold text-[#0B192C] sm:text-3xl">
                Event Overview &amp; Format
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                INDUSTRIX 2026 was held on <strong>{event.displayDate}</strong> at{' '}
                <strong>{event.venue}</strong>. Organized by the ASME BSACIST Student Section in
                association with the Department of Mechanical Engineering, the hackathon invited
                student innovators to analyze real industrial and occupational safety challenges and
                present technically justified engineering solutions.
              </p>

              <dl className="grid gap-4 sm:grid-cols-2 pt-2">
                <div className="rounded-sm border border-slate-200 bg-slate-50 p-4">
                  <dt className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                    <Calendar className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                    Event Date
                  </dt>
                  <dd className="mt-1.5 text-sm font-bold text-[#0B192C] tabular-nums">
                    {event.displayDate}
                  </dd>
                  <dd className="mt-0.5 text-xs text-slate-500">
                    Final submission closed: {submissionDeadline}
                  </dd>
                </div>

                <div className="rounded-sm border border-slate-200 bg-slate-50 p-4">
                  <dt className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                    <MapPin className="h-4 w-4 text-[#125291]" aria-hidden="true" />
                    Venue
                  </dt>
                  <dd className="mt-1.5 text-sm font-bold text-[#0B192C]">
                    Seminar Hall, MS Block, 3rd Floor
                  </dd>
                  <dd className="mt-0.5 text-xs text-slate-500">
                    B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai
                  </dd>
                </div>
              </dl>

              <div className="pt-1">
                <ButtonLink to="/events" variant="secondary" size="sm">
                  Back to All Events
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Competition Tracks */}
      <section className="bg-blueprint-light border-b border-slate-200 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="TRACK ARCHITECTURE"
            title="Two Hackathon Tracks"
            description="Teams competed in either the Industry-based Hackathon (IBH) or the Industrial Safety-based Hackathon (ISBH), each with dedicated submission guidelines."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {trackFormats.map((track) => (
              <article key={track.code} className="rounded-sm border border-slate-200 bg-white p-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C8102E]">
                  {track.code}
                </span>
                <h3 className="mt-1.5 text-xl font-bold text-[#0B192C]">{track.name}</h3>
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-sm bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  {track.format}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {track.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0B192C]" aria-hidden="true" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Problem Statement Compendium */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="PROBLEM STATEMENT COMPENDIUM"
            title="Archived Problem Statements (20 Challenges)"
            description="Official problem statements published in the IBH and ISBH compendiums for INDUSTRIX 2026."
          />

          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter problem statements by track">
            {(
              [
                { key: 'all', label: `All Tracks (${problemStatements.length})` },
                { key: 'Industry-based Hackathon', label: 'Industry-based Hackathon (12)' },
                { key: 'Industrial Safety-based Hackathon', label: 'Industrial Safety-based Hackathon (8)' },
              ] as const
            ).map((tab) => {
              const active = selectedTrack === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTrack(tab.key)}
                  className={`rounded-sm border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#0B192C] bg-[#0B192C] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {filteredStatements.map((ps) => (
              <article
                key={ps.psCode}
                className="flex flex-col justify-between rounded-sm border border-slate-200 bg-slate-50/60 p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-sm bg-[#0B192C] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                      {ps.psCode}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {ps.industry ? `Reference: ${ps.industry}` : 'Safety Track'}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#0B192C] leading-snug">
                    {ps.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{ps.brief}</p>
                </div>

                <div className="mt-4 border-t border-slate-200/80 pt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
                  <span>{ps.domain}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Inauguration Schedule & Judging Rubric */}
      <section className="bg-blueprint-light border-b border-slate-200 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Program Schedule */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-500 mb-2">
                <Clock className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                INAUGURAL SCHEDULE • 12 NOV 2026
              </div>
              <h2 className="text-2xl font-bold text-[#0B192C]">Program Schedule</h2>
              <p className="mt-1.5 text-xs text-slate-600">
                Opening ceremony conducted at the MS Block Seminar Hall.
              </p>

              <div className="mt-5 overflow-hidden rounded-sm border border-slate-200 bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[11px] uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Time</th>
                      <th className="px-4 py-3">Program</th>
                      <th className="px-4 py-3">Person in Charge</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {inaugurationSchedule.map((row) => (
                      <tr key={row.sNo}>
                        <td className="px-4 py-3 font-mono text-slate-600 whitespace-nowrap tabular-nums">
                          {row.time}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#0B192C]">{row.program}</td>
                        <td className="px-4 py-3 text-slate-600">
                          <span className="block font-medium text-slate-800">{row.personInCharge}</span>
                          {row.designation ? (
                            <span className="text-[11px] text-slate-500">{row.designation}</span>
                          ) : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Evaluation Criteria */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-500 mb-2">
                <Award className="h-4 w-4 text-[#125291]" aria-hidden="true" />
                EVALUATION RUBRIC • 100 MARKS
              </div>
              <h2 className="text-2xl font-bold text-[#0B192C]">Judging &amp; Evaluation Criteria</h2>
              <p className="mt-1.5 text-xs text-slate-600">
                Solutions were evaluated on technical reasoning, validation evidence, and feasibility
                rather than presentation polish alone.
              </p>

              <div className="mt-5 overflow-hidden rounded-sm border border-slate-200 bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[11px] uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Criteria</th>
                      <th className="px-4 py-3">Evaluation Focus</th>
                      <th className="px-4 py-3 text-right">Max</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {evaluationCriteria.map((item) => (
                      <tr key={item.sNo}>
                        <td className="px-4 py-3 font-semibold text-[#0B192C]">{item.criteria}</td>
                        <td className="px-4 py-3 text-slate-600">{item.focus}</td>
                        <td className="px-4 py-3 text-right font-mono font-semibold text-[#0B192C] tabular-nums">
                          {item.maxMarks}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-slate-50 font-bold text-[#0B192C]">
                      <td className="px-4 py-3" colSpan={2}>
                        Total Score
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums">100</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Problem Statement References (Verification Note) */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="INDUSTRY REFERENCES"
            title="Industry Organizations in Problem Compendiums"
            description="Organizations referenced in the supplied INDUSTRIX 2026 problem-statement compendiums and prior event material."
          />

          <div className="mt-6 rounded-sm border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950 flex items-start gap-3">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
            <div>
              <strong>Verification Notice:</strong> The organizations below appeared in the
              supplied problem-statement compendium and prior event material. Official sponsor
              labels and company logos are withheld until the final approved sponsor confirmation
              list is supplied.
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industryPartnersMentioned.map((partner) => (
              <div
                key={partner.name}
                className="rounded-sm border border-slate-200 bg-slate-50 p-4"
              >
                <h3 className="text-sm font-bold text-[#0B192C]">{partner.name}</h3>
                <p className="mt-1 text-xs text-slate-600">{partner.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Photo Gallery Placeholder */}
      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="EVENT PHOTOGRAPHY"
            title="INDUSTRIX 2026 Photo Gallery"
            description="Approved event photographs covering inauguration, presentations, judging, awards, and organizing team."
          />

          <div className="mt-8">
            <MediaPlaceholder
              code="ARCHIVE GALLERY // AWAITING DRIVE PHOTOS"
              title="INDUSTRIX 2026 Event Photographs Pending Upload"
              description="No event photographs were included in the starter package. Once approved Drive photos are added and permissions verified, selected highlights across inauguration, participants, judging, awards, and team groups will appear here."
              folderHint="public/assets/events/industrix/"
              aspectClass="min-h-[260px]"
            />
          </div>
        </div>
      </section>
    </>
  );
};
