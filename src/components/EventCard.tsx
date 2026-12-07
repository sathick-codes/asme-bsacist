import React from 'react';
import { Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EventRecord, classifyEventByDate } from '../data/events';

interface EventCardProps {
  event: EventRecord;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const status = classifyEventByDate(event.date);
  const isPast = status === 'past';

  return (
    <article className="group flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6 transition-colors hover:border-[#0B192C]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500">
            {event.badgeLabel}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide ${
              isPast
                ? 'bg-slate-100 text-slate-700 border border-slate-300'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${isPast ? 'bg-slate-500' : 'bg-emerald-600'}`}
              aria-hidden="true"
            />
            {isPast ? 'Past Event • Archive' : 'Upcoming'}
          </span>
        </div>

        <h3 className="text-xl font-bold text-[#0B192C] group-hover:text-[#125291] transition-colors">
          <Link to={event.detailRoute} className="focus-visible:outline-none">
            {event.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-slate-600">{event.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{event.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {event.tracks.map((track) => (
            <span
              key={track}
              className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700"
            >
              {track}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-4">
        <dl className="space-y-2 text-xs text-slate-600">
          <div className="flex items-start gap-2">
            <dt className="sr-only">Date</dt>
            <Calendar className="h-4 w-4 shrink-0 text-[#C8102E] mt-0.5" aria-hidden="true" />
            <dd className="font-medium text-slate-800 tabular-nums">{event.displayDate}</dd>
          </div>
          <div className="flex items-start gap-2">
            <dt className="sr-only">Venue</dt>
            <MapPin className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" aria-hidden="true" />
            <dd>{event.venue}</dd>
          </div>
        </dl>

        <div className="mt-5">
          <Link
            to={event.detailRoute}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#C8102E] transition-colors"
          >
            {isPast ? 'View event archive' : 'View event details'}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};
