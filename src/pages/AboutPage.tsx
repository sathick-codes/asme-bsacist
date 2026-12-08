import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { leaders, interestMix } from '../data/leadership';
import { teamPhoto } from '../data/gallery';
import { siteContent } from '../data/siteContent';

const values = [
  { title: 'Learn by building', text: 'Competitions, prototypes and design challenges come before slides and theory alone.' },
  { title: 'Work with industry', text: 'Problem statements come from real plants and companies, so students meet real constraints.' },
  { title: 'Open to every student', text: 'The section welcomes mechanical students from every year and every technical interest.' },
];

export const AboutPage: React.FC = () => {
  const { organization } = siteContent;
  const advisor = leaders.find((l) => l.group === 'advisor');
  const officers = leaders.filter((l) => l.group === 'officer');
  const extra = leaders.filter((l) => l.group === 'leadership');
  const maxCount = Math.max(...interestMix.map((i) => i.count));

  return (
    <>
      <PageMeta
        title="About"
        description="About the ASME BSACIST Student Section: our mission, our 2026 leadership team and the technical interests of our members."
      />
      <PageBanner
        code="ABOUT"
        title="A student section of ASME, built by mechanical engineers at Crescent"
        description={`${organization.name} is based in the ${organization.department} at ${organization.institution}, Chennai.`}
        breadcrumbs={[{ label: 'About' }]}
      />

      {/* Team photo + intro */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <figure>
            {teamPhoto.driveId || teamPhoto.local ? (
              <img
                src={teamPhoto.local ?? `https://drive.google.com/thumbnail?id=${teamPhoto.driveId}&sz=w1600`}
                alt={teamPhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full rounded-sm bg-slate-100 object-cover"
              />
            ) : (
              <OptimizedPicture
                avifSrc="/assets/optimized/mech-building.avif"
                webpSrc="/assets/optimized/mech-building.webp"
                fallbackSrc="/assets/campus/DEPARTMENT OF MECHANICAL ENGINEERING.png"
                alt="School of Mechanical Sciences building"
                width={973}
                height={743}
                imgClassName="w-full rounded-sm border border-slate-200 object-cover"
              />
            )}
            <figcaption className="mt-2 text-xs text-slate-500">
              {teamPhoto.driveId || teamPhoto.local ? 'The ASME BSACIST team.' : 'School of Mechanical Sciences. The team photograph will appear here.'}
            </figcaption>
          </figure>
          <div>
            <h2 className="text-2xl font-bold text-[#0B192C] sm:text-3xl">What the section does</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              ASME, the American Society of Mechanical Engineers, sets standards and shares knowledge across the
              profession. Our student section carries that into the department through technical talks, design and
              robotics competitions, and industry-linked hackathons such as INDUSTRIX 2026.
            </p>
            <ul className="mt-6 space-y-4">
              {values.map((v) => (
                <li key={v.title} className="border-l-2 border-[#C8102E] pl-4">
                  <p className="font-semibold text-[#0B192C]">{v.title}</p>
                  <p className="mt-0.5 text-sm text-slate-600">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="team" className="scroll-mt-24 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="LEADERSHIP"
            title="The 2026 leadership team"
            description="Titles are the official ASME section roles. The department role each member holds is shown beneath."
          />

          {advisor ? (
            <div className="mt-8 rounded-sm border border-slate-200 bg-white p-6">
              <p className="text-sm font-semibold text-[#C8102E]">{advisor.asmeRole}</p>
              <p className="mt-1 text-xl font-bold text-[#0B192C]">{advisor.name}</p>
              <p className="text-sm text-slate-600">{advisor.deptRole}, {organization.department}</p>
            </div>
          ) : null}

          <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {officers.map((m) => (
              <li key={m.id} className="rounded-sm border border-slate-200 bg-white p-5">
                <p className="text-sm font-semibold text-[#C8102E]">{m.asmeRole}</p>
                <p className="mt-1 text-lg font-bold leading-snug text-[#0B192C]">{m.name}</p>
                <p className="mt-1 text-sm text-slate-600">Department role: {m.deptRole}</p>
                {m.aoi ? <p className="mt-3 text-xs text-slate-500">Area of interest: {m.aoi}</p> : null}
              </li>
            ))}
          </ol>

          <h3 className="mt-10 text-base font-semibold text-[#0B192C]">Additional student leadership</h3>
          <p className="mt-1 text-sm text-slate-600">Recognised by the section with additional leadership responsibility.</p>
          <ul className="mt-4 grid gap-5 md:grid-cols-3">
            {extra.map((m) => (
              <li key={m.id} className="rounded-sm border border-slate-200 bg-white p-5">
                <p className="text-sm font-semibold text-[#125291]">{m.deptRole}</p>
                <p className="mt-1 text-lg font-bold text-[#0B192C]">{m.name}</p>
                {m.aoi ? <p className="mt-2 text-xs text-slate-500">Area of interest: {m.aoi}</p> : null}
                {m.email ? (
                  <a href={`mailto:${m.email}`} className="mt-2 block break-all text-xs font-medium text-[#125291] hover:underline">
                    {m.email}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-600">
            An executive body of student members from every batch supports these roles.
          </p>
        </div>
      </section>

      {/* Interests */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="MEMBERS"
            title="What our members are drawn to"
            description="Members pick an ASME technical division as their area of interest. Robotics and design engineering lead."
          />
          <ul className="mt-8 space-y-3">
            {interestMix.map((i) => (
              <li key={i.label} className="grid grid-cols-[minmax(0,1fr)_2fr_2rem] items-center gap-3 text-sm">
                <span className="text-slate-700">{i.label}</span>
                <span className="h-2.5 rounded-sm bg-slate-100" aria-hidden="true">
                  <span className="block h-full rounded-sm bg-[#125291]" style={{ width: `${(i.count / maxCount) * 100}%` }} />
                </span>
                <span className="text-right font-mono tabular-nums text-slate-600">{i.count}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};
