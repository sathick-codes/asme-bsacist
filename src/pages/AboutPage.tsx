import React from 'react';
import { Mail } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { leaders, technicalDivisions, type Leader } from '../data/leadership';
import { teamPhoto } from '../data/gallery';
import { siteContent } from '../data/siteContent';
import { gmailComposeUrl } from '../lib/mail';

const values = [
  { title: 'Learn by building', text: 'Competitions, prototypes and design challenges come before slides and theory alone.' },
  { title: 'Work with industry', text: 'Problem statements come from real plants and companies, so students meet real constraints.' },
  { title: 'Open to every student', text: 'The section welcomes mechanical students from every year and every technical interest.' },
];

const MailLink: React.FC<{ leader: Leader }> = ({ leader }) => (
  <a
    href={gmailComposeUrl({ to: leader.email, subject: '[ASME BSACIST] ' })}
    target="_blank"
    rel="noopener noreferrer"
    className="mt-3 flex items-start gap-1.5 break-all text-xs font-medium text-[#125291] hover:underline"
    title={`Write to ${leader.name} in Gmail`}
  >
    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    {leader.email}
  </a>
);

export const AboutPage: React.FC = () => {
  const { organization } = siteContent;
  const advisor = leaders.find((l) => l.group === 'advisor');
  const officers = leaders.filter((l) => l.group === 'officer');
  const extra = leaders.filter((l) => l.group === 'leadership');

  return (
    <>
      <PageMeta
        title="About"
        description="About the ASME BSACIST Student Section: our mission, our 2026 leadership team and the ASME technical divisions."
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
            <OptimizedPicture
              webpSrc={teamPhoto.src}
              fallbackSrc={teamPhoto.fallback}
              alt={teamPhoto.alt}
              width={teamPhoto.width}
              height={teamPhoto.height}
              imgClassName="h-auto w-full rounded-sm"
            />
            <figcaption className="mt-2 text-xs text-slate-500">The INDUSTRIX 2026 organising team.</figcaption>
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
            description="Official ASME section roles, with each leader's mail ID. Selecting a mail ID opens a pre-filled message in Gmail."
          />

          {advisor ? (
            <div className="mt-8 rounded-sm border border-slate-200 bg-white p-6">
              <p className="text-sm font-semibold text-[#C8102E]">{advisor.asmeRole}</p>
              <p className="mt-1 text-xl font-bold text-[#0B192C]">{advisor.name}</p>
              <p className="text-sm text-slate-600">{organization.department}</p>
              <MailLink leader={advisor} />
            </div>
          ) : null}

          <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {officers.map((m) => (
              <li key={m.id} className="rounded-sm border border-slate-200 bg-white p-5">
                <p className="text-sm font-semibold text-[#C8102E]">{m.asmeRole}</p>
                <p className="mt-1 text-lg font-bold leading-snug text-[#0B192C]">{m.name}</p>
                {m.aoi ? <p className="mt-2 text-xs text-slate-500">Area of interest: {m.aoi}</p> : null}
                <MailLink leader={m} />
              </li>
            ))}
          </ol>

          <h3 className="mt-10 text-base font-semibold text-[#0B192C]">Additional student leadership</h3>
          <p className="mt-1 text-sm text-slate-600">Recognised by the section with additional leadership responsibility.</p>
          <ul className="mt-4 grid gap-5 md:grid-cols-3">
            {extra.map((m) => (
              <li key={m.id} className="rounded-sm border border-slate-200 bg-white p-5">
                <p className="text-lg font-bold text-[#0B192C]">{m.name}</p>
                {m.aoi ? <p className="mt-2 text-xs text-slate-500">Area of interest: {m.aoi}</p> : null}
                <MailLink leader={m} />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-600">
            An executive body of student members from every batch supports these roles.
          </p>
        </div>
      </section>

      {/* Technical divisions */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader code="DIVISIONS" title="ASME technical divisions" />
          <ul className="mt-8 grid gap-x-8 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {technicalDivisions.map((d) => (
              <li key={d.code} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-slate-200 py-2.5 text-sm">
                <span className="font-mono tabular-nums text-slate-500">{d.code}</span>
                <span className="text-[#0B192C]">{d.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};
