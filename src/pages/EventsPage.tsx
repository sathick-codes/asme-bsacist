import React from 'react';
import { CalendarClock, Archive } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { EventCard } from '../components/EventCard';
import { ButtonLink } from '../components/ButtonLink';
import { eventsCatalog, classifyEventByDate } from '../data/events';

export const EventsPage: React.FC = () => {
  const upcomingEvents = eventsCatalog.filter((e) => classifyEventByDate(e.date) === 'upcoming');
  const pastEvents = eventsCatalog.filter((e) => classifyEventByDate(e.date) === 'past');

  return (
    <>
      <PageMeta
        title="Events"
        description="Upcoming schedule and archived past events organized by the ASME BSACIST Student Section."
      />

      <PageBanner
        code="SECTION 03 // EVENTS"
        title="Events & Technical Archive"
        description="Date-driven listing separating upcoming section announcements from completed event archives."
        breadcrumbs={[{ label: 'Events' }]}
      />

      {/* Upcoming Events */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="SCHEDULE // UPCOMING"
            title="Upcoming Events"
            description="Events scheduled on or after the current calendar date."
          />

          {upcomingEvents.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {upcomingEvents.map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-sm border border-dashed border-slate-300 bg-slate-50 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-500">
                  <CalendarClock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0B192C]">
                    No Upcoming Events Currently Scheduled
                  </h3>
                  <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                    New workshops, technical talks, and competitions will be posted here as soon as
                    dates and venues are officially confirmed. Follow our LinkedIn or Instagram
                    channels for announcements.
                  </p>
                </div>
              </div>
              <ButtonLink to="/join" variant="secondary" size="sm" className="shrink-0">
                Get Involved
              </ButtonLink>
            </div>
          )}
        </div>
      </section>

      {/* Past Events */}
      <section className="bg-blueprint-light py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="ARCHIVE // COMPLETED"
            title="Past Events"
            description="Completed events documented for technical reference and institutional record."
            action={
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">
                <Archive className="h-4 w-4" aria-hidden="true" />
                {pastEvents.length} archived {pastEvents.length === 1 ? 'event' : 'events'}
              </span>
            }
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {pastEvents.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
