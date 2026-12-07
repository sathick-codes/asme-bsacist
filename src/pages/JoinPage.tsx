import React from 'react';
import { Users, Mail, ExternalLink, Check, ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { ButtonLink } from '../components/ButtonLink';
import { siteContent } from '../data/siteContent';

const participationWays = [
  {
    step: '01',
    title: 'Connect via Official Channels',
    desc: 'Reach out to the student section by email or join our official LinkedIn Group and Instagram updates to stay informed about sessions and events.',
  },
  {
    step: '02',
    title: 'Attend Technical Activities & Challenges',
    desc: 'Participate in technical talks, workshops, design competitions, and national-level events organized with the Department of Mechanical Engineering.',
  },
  {
    step: '03',
    title: 'Collaborate on Engineering Initiatives',
    desc: 'Bring project ideas, team up with peers across disciplines, or contribute to organizing future ASME BSACIST student programs.',
  },
];

export const JoinPage: React.FC = () => {
  const { organization } = siteContent;

  return (
    <>
      <PageMeta
        title="Join ASME"
        description="Learn how students at B.S. Abdur Rahman Crescent Institute of Science and Technology can participate in the ASME BSACIST Student Section."
      />

      <PageBanner
        code="SECTION 07 // PARTICIPATE"
        title="Join the ASME BSACIST Student Section"
        description="Participation in the student section is open to all students at B.S. Abdur Rahman Crescent Institute of Science and Technology."
        breadcrumbs={[{ label: 'Join ASME' }]}
      />

      {/* Open Participation Statement */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#C8102E]">
                <Users className="h-4 w-4" aria-hidden="true" />
                Open to All Students
              </span>
              <h2 className="text-2xl font-bold text-[#0B192C] sm:text-3xl">
                How to Get Involved
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Participation in the <strong>{organization.name}</strong> is open to all students.
                Whether you are exploring mechanical design, industrial safety, manufacturing,
                sustainability, or cross-disciplinary engineering, you are welcome to attend
                section activities and connect with student coordinators.
              </p>

              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  'Open to students across academic years and engineering disciplines at BSACIST.',
                  'Participate in technical talks, design challenges, workshops, and collaborative projects.',
                  'Contact the section directly for upcoming orientation or activity details.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-emerald-700 mt-1" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <ButtonLink
                  href={`mailto:${organization.official_email}?subject=Student%20Section%20Participation%20Inquiry`}
                  variant="primary"
                  size="lg"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email the Section
                </ButtonLink>
                <ButtonLink to="/contact" variant="secondary" size="lg">
                  View All Contact Channels
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-sm border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-5">
                <span className="font-mono text-xs uppercase tracking-widest text-slate-500">
                  OFFICIAL CHANNELS
                </span>
                <h3 className="text-lg font-bold text-[#0B192C]">Stay Connected</h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  For current announcements, membership inquiries, or volunteering opportunities,
                  reach out directly via our verified section channels:
                </p>

                <div className="space-y-3">
                  <a
                    href={`mailto:${organization.official_email}`}
                    className="flex items-center justify-between rounded-sm border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#0B192C] hover:border-[#0B192C] transition-colors"
                  >
                    <span>{organization.official_email}</span>
                    <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                  <a
                    href={organization.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-sm border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#0B192C] hover:border-[#0B192C] transition-colors"
                  >
                    <span>ASME BSACIST LinkedIn Group</span>
                    <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                  <a
                    href={organization.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-sm border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#0B192C] hover:border-[#0B192C] transition-colors"
                  >
                    <span>@asme_bsacist on Instagram</span>
                    <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Steps */}
      <section className="bg-blueprint-light py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="PARTICIPATION PATHWAY"
            title="Three Simple Steps to Engage"
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {participationWays.map((item) => (
              <div key={item.step} className="rounded-sm border border-slate-200 bg-white p-6">
                <span className="font-mono text-xs font-semibold text-[#C8102E]">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#0B192C]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
