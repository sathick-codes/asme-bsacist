import React from 'react';
import { Target, Eye, Compass, Building2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { ButtonLink } from '../components/ButtonLink';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { siteContent } from '../data/siteContent';
import { activityAreas } from '../data/activities';

const coreValues = [
  {
    title: 'Technical Rigour',
    desc: 'Rooting student work in sound engineering analysis, safety principles, and reproducible documentation.',
  },
  {
    title: 'Industry Relevance',
    desc: 'Bridging classroom theory with practical industrial manufacturing, sustainability, and workplace safety problems.',
  },
  {
    title: 'Open Collaboration',
    desc: 'Welcoming students across disciplines to learn, build, and exchange ideas respectfully.',
  },
  {
    title: 'Integrity & Transparency',
    desc: 'Communicating verified outcomes accurately and protecting student privacy across all section records.',
  },
];

export const AboutPage: React.FC = () => {
  const { organization, advisor } = siteContent;

  return (
    <>
      <PageMeta
        title="About"
        description="Learn about the ASME BSACIST Student Section, its mission, vision, values, and institutional context within the Department of Mechanical Engineering."
      />

      <PageBanner
        code="SECTION 01 // ABOUT"
        title="About the ASME BSACIST Student Section"
        description={`Student engineering community hosted within the ${organization.department} at ${organization.institution}, Chennai.`}
        breadcrumbs={[{ label: 'About' }]}
      />

      {/* Context & Institutional Overview */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[#C8102E] font-semibold">
                Overview &amp; Scope
              </span>
              <h2 className="text-2xl font-bold text-[#0B192C] sm:text-3xl">
                Connecting Crescent Engineering Students with Mechanical Practice
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                The <strong>{organization.name}</strong> operates as a student-led technical
                organization associated with the <strong>{organization.department}</strong> at{' '}
                <strong>{organization.institution}</strong> in {organization.location}.
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Guided by Faculty Coordinator <strong>{advisor.name}</strong> and led by student
                officers, the section creates structured opportunities for students to engage with
                real industrial problem statements, engineering design challenges, and peer-led
                technical learning.
              </p>
              <div className="rounded-sm border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                <strong className="text-[#0B192C]">Scope Note:</strong> This site documents the
                local student section’s verified activities, leadership, and event archives at
                BSACIST and does not represent official global ASME policy or unverified endorsements.
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-slate-200 bg-slate-50">
                <OptimizedPicture
                  avifSrc="/assets/optimized/mech-building.avif"
                  webpSrc="/assets/optimized/mech-building.webp"
                  fallbackSrc="/assets/campus/DEPARTMENT OF MECHANICAL ENGINEERING.png"
                  alt="School of Mechanical Sciences building at BSACIST"
                  width={973}
                  height={743}
                  loading="lazy"
                  imgClassName="w-full h-auto object-cover"
                />
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-slate-500 font-mono">
                <Building2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>{organization.department} • {organization.institution}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-blueprint-light border-b border-slate-200 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="PURPOSE & PRINCIPLES"
            title="Mission, Vision & Core Values"
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-sm border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#0B192C] text-white">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#0B192C]">Our Mission</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                To cultivate practical mechanical engineering competence, collaborative design
                thinking, and industrial safety awareness among BSACIST students through technical
                programs, design challenges, and industry-aligned problem solving.
              </p>
            </div>

            <div className="rounded-sm border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#C8102E] text-white">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#0B192C]">Our Vision</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                To sustain an inclusive, active campus engineering society where students bridge
                academic fundamentals with real-world manufacturing, sustainability, and mechanical
                systems innovation.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((val, idx) => (
              <div key={val.title} className="rounded-sm border border-slate-200 bg-white p-5">
                <span className="font-mono text-xs text-slate-400">0{idx + 1}</span>
                <h4 className="mt-2 text-base font-bold text-[#0B192C]">{val.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Activities */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="ACTIVITY FRAMEWORK"
            title="What the Student Section Organizes"
            description="Key activity categories designed to support student growth across technical and professional dimensions."
            action={
              <ButtonLink to="/events" variant="primary">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Events
              </ButtonLink>
            }
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activityAreas.map((area) => (
              <div key={area.id} className="rounded-sm border border-slate-200 bg-slate-50/70 p-5">
                <span className="font-mono text-[11px] text-slate-500">{area.code}</span>
                <h3 className="mt-1.5 text-base font-bold text-[#0B192C]">{area.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
