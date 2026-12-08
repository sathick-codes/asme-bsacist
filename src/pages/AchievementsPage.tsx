import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { achievementsList } from '../data/achievements';

export const AchievementsPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Achievements"
        description="Milestones achieved by ASME BSACIST student members, including INDUSTRIX 2026 with 100+ participants."
      />
      <PageBanner
        code="ACHIEVEMENTS"
        title="What our student members have achieved"
        description="Every entry here is a verified milestone. Competition results and awards are added as members confirm them."
        breadcrumbs={[{ label: 'Achievements' }]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ol className="relative space-y-8 border-l-2 border-slate-200 pl-8">
            {achievementsList.map((a) => (
              <li key={a.id} className="relative">
                <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-[#C8102E] bg-white" aria-hidden="true" />
                <p className="font-mono text-xs font-medium text-slate-500">{a.year}</p>
                <div className="mt-1 grid gap-4 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <div>
                    <h2 className="text-xl font-bold text-[#0B192C]">{a.title}</h2>
                    <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">{a.description}</p>
                  </div>
                  {a.stat ? (
                    <div className="sm:text-right">
                      <p className="font-display text-4xl font-bold text-[#125291] tabular-nums">{a.stat.value}</p>
                      <p className="text-xs text-slate-500">{a.stat.label}</p>
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 rounded-sm border border-dashed border-slate-300 bg-slate-50 p-6">
            <p className="font-semibold text-[#0B192C]">More to come</p>
            <p className="mt-1 text-sm text-slate-600">
              Competition wins, paper publications and ASME recognitions by student members will be listed here once
              each result is confirmed. Members can send details to the section email.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
