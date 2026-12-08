import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { updates } from '../data/updates';

export const UpdatesPage: React.FC = () => {
  return (
    <>
      <PageMeta title="Updates" description="Latest updates from the ASME BSACIST Student Section: guest lectures, team meetings and event news." />
      <PageBanner
        code="UPDATES"
        title="Section updates"
        description="Announcements, guest lectures and team meetings. Items marked coming soon will be filled in as details are confirmed."
        breadcrumbs={[{ label: 'Updates' }]}
      />
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">
          {updates.map((u) => {
            const soon = u.status === 'Coming soon';
            return (
              <article
                key={u.id}
                className={`rounded-sm border p-6 ${soon ? 'border-dashed border-slate-300 bg-slate-50' : 'border-slate-200 bg-white'}`}
              >
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${soon ? 'text-amber-700' : 'text-emerald-700'}`}
                  >
                    {soon ? <Clock className="h-3.5 w-3.5" aria-hidden="true" /> : <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                    {u.status}
                  </span>
                  <span className="text-slate-500">{u.displayDate}</span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-[#0B192C]">{u.title}</h2>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{u.summary}</p>
                {u.href ? (
                  <Link to={u.href} className="mt-4 inline-block text-sm font-semibold text-[#125291] hover:text-[#0B192C]">
                    {u.ctaLabel}
                  </Link>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
};
