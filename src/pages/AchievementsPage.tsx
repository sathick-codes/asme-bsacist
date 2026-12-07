import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { ButtonLink } from '../components/ButtonLink';
import { achievementsList } from '../data/achievements';

export const AchievementsPage: React.FC = () => {
  const verifiedItems = achievementsList.filter((item) => item.verified);
  const pendingItems = achievementsList.filter((item) => !item.verified);

  return (
    <>
      <PageMeta
        title="Achievements"
        description="Verified milestones, recognitions, competition outcomes, and publications of the ASME BSACIST Student Section."
      />

      <PageBanner
        code="SECTION 05 // ACHIEVEMENTS"
        title="Milestones & Achievements"
        description="A transparent record of verified section milestones alongside archive slots for competition results and publications awaiting official confirmation."
        breadcrumbs={[{ label: 'Achievements' }]}
      />

      {/* Verified Section Milestones */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="VERIFIED RECORD"
            title="Confirmed Section Milestones"
            description="Only milestones supported by supplied section documentation are listed as verified."
          />

          <div className="mt-8 space-y-4">
            {verifiedItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-4 rounded-sm border border-slate-200 bg-slate-50/70 p-6 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-emerald-50 border border-emerald-200 text-emerald-700">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="font-semibold text-emerald-800 uppercase tracking-wider">
                        {item.category}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-600 tabular-nums">{item.year}</span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-[#0B192C]">{item.title}</h3>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ButtonLink to="/events/industrix-2026" variant="secondary" size="sm" className="shrink-0">
                  View Archive
                </ButtonLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pending Verification Slots */}
      <section className="bg-blueprint-light py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="PENDING CONFIRMATION"
            title="Competition Outcomes & Publications"
            description="No unverified awards or competition claims are displayed. Editable entries in src/data/achievements.ts can be populated once official evidence is provided."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {pendingItems.map((item) => (
              <article
                key={item.id}
                className="rounded-sm border border-dashed border-slate-300 bg-white p-6"
              >
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                  <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span className="uppercase tracking-wider">{item.category}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#0B192C]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
