import React from 'react';
import { Cpu, FileCode2, ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { ButtonLink } from '../components/ButtonLink';
import { projectArchiveSlots } from '../data/projects';
import { siteContent } from '../data/siteContent';

export const ProjectsPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Projects & Innovation"
        description="Curated archive structure for student engineering projects, CAD models, simulations, prototypes, and research at ASME BSACIST."
      />

      <PageBanner
        code="SECTION 04 // PROJECTS & INNOVATION"
        title="Projects & Engineering Innovation"
        description="Structured showcase ready for verified student engineering projects, CAD assemblies, simulations, prototypes, and research."
        breadcrumbs={[{ label: 'Projects & Innovation' }]}
      />

      <section className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-slate-200 bg-slate-50 p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#0B192C] text-white">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#0B192C]">
                  Awaiting Approved Project Records
                </h2>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Only student projects, prototypes, CAD files, and research confirmed by approved
                  documentation and contributor consent are published here. Below are editable
                  archive templates showing how entries will be presented.
                </p>
              </div>
            </div>
            <ButtonLink
              href={`mailto:${siteContent.organization.official_email}?subject=ASME%20BSACIST%20Project%20Submission`}
              variant="primary"
              size="sm"
              className="shrink-0"
            >
              Submit a Project
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-blueprint-light border-b border-slate-200 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="EDITABLE ARCHIVE SLOTS"
            title="Project Documentation Templates"
            description="Add confirmed entries in src/data/projects.ts and place approved project visuals in public/assets/projects/."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {projectArchiveSlots.map((slot) => (
              <article
                key={slot.id}
                className="flex flex-col justify-between rounded-sm border border-dashed border-slate-300 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-slate-500">
                      {slot.slotCode}
                    </span>
                    <span className="rounded-sm bg-slate-100 border border-slate-200 px-2 py-0.5 font-mono text-[10px] font-medium uppercase text-slate-600">
                      {slot.status}
                    </span>
                  </div>
                  <span className="mt-3 block font-mono text-xs text-[#125291] font-medium">
                    {slot.domain}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-[#0B192C]">{slot.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{slot.summary}</p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Required Documentation
                  </span>
                  <ul className="mt-2 space-y-1 text-xs text-slate-600">
                    {slot.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-slate-400" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <MediaPlaceholder
              code="PROJECT MEDIA // PUBLIC/ASSETS/PROJECTS"
              title="Project & Prototype Photography Slot"
              description="High-resolution photographs of student prototypes, CAD renders, or lab apparatus will be displayed here once approved."
              folderHint="public/assets/projects/"
              aspectClass="min-h-[200px]"
            />
          </div>
        </div>
      </section>
    </>
  );
};
