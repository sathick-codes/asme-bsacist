import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Wrench,
  Compass,
  Layers,
  Building2,
  Cpu,
  Users,
  BookOpen,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ButtonLink } from '../components/ButtonLink';
import { BlueprintHeroVisual } from '../components/BlueprintHeroVisual';
import { SectionHeader } from '../components/SectionHeader';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { siteContent } from '../data/siteContent';
import { activityAreas } from '../data/activities';
import { eventsCatalog, classifyEventByDate } from '../data/events';
import { latestUpdates } from '../data/updates';

const activityIconMap: Record<string, React.ReactNode> = {
  'technical-talks': <BookOpen className="h-5 w-5 text-[#125291]" aria-hidden="true" />,
  workshops: <Wrench className="h-5 w-5 text-[#125291]" aria-hidden="true" />,
  'design-competitions': <Compass className="h-5 w-5 text-[#C8102E]" aria-hidden="true" />,
  'industry-engagement': <Building2 className="h-5 w-5 text-[#125291]" aria-hidden="true" />,
  'student-projects': <Cpu className="h-5 w-5 text-[#125291]" aria-hidden="true" />,
  outreach: <Users className="h-5 w-5 text-[#125291]" aria-hidden="true" />,
};

const directoryCards = [
  { to: '/about', code: '01', title: 'About the Section', desc: 'Mission, values & institutional context' },
  { to: '/team', code: '02', title: 'Leadership Roster', desc: 'Faculty advisor & confirmed officers' },
  { to: '/events', code: '03', title: 'Events & Archive', desc: 'Upcoming calendar & past archives' },
  { to: '/projects', code: '04', title: 'Projects & Innovation', desc: 'CAD, simulation & prototype slots' },
  { to: '/achievements', code: '05', title: 'Achievements', desc: 'Section milestones & outcomes' },
  { to: '/gallery', code: '06', title: 'Media Gallery', desc: 'Categorized visual archive' },
  { to: '/join', code: '07', title: 'Join ASME BSACIST', desc: 'Open student participation guide' },
  { to: '/contact', code: '08', title: 'Contact & Channels', desc: 'Official email & social communities' },
];

export const HomePage: React.FC = () => {
  const { organization } = siteContent;
  const featuredEvent = eventsCatalog[0];
  const featuredStatus = classifyEventByDate(featuredEvent.date);

  return (
    <>
      <PageMeta
        title="Home"
        description="Official website of the ASME BSACIST Student Section at the Department of Mechanical Engineering, B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai."
      />

      {/* HERO */}
      <section className="bg-blueprint-navy relative overflow-hidden border-b border-slate-800 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-sm border border-slate-700 bg-slate-900/70 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-slate-300">
                <span className="h-1.5 w-1.5 bg-[#C8102E]" aria-hidden="true" />
                ASME BSACIST Student Section • Chennai
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] leading-[1.08]">
                Engineering Ideas.
                <span className="block text-slate-300">Building What’s Next.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                A student-led mechanical engineering community within the{' '}
                <strong className="font-semibold text-white">{organization.department}</strong> at{' '}
                <strong className="font-semibold text-white">{organization.institution}</strong>,
                fostering technical inquiry, industry collaboration, and applied design.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ButtonLink to="/events" variant="accent" size="lg">
                  Explore Events
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink to="/join" variant="outline-light" size="lg">
                  Join the Section
                </ButtonLink>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  About the section
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <BlueprintHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section aria-label="Institutional Identity" className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3 md:divide-x md:divide-slate-200">
            <div className="flex items-center gap-3.5 md:pr-6">
              <OptimizedPicture
                avifSrc="/assets/optimized/asme-bsacist-square.avif"
                webpSrc="/assets/optimized/asme-bsacist-square.webp"
                fallbackSrc="/assets/branding/ASME-BSACIST 1x1.jpg"
                alt="ASME BSACIST Student Section emblem"
                width={600}
                height={600}
                loading="eager"
                imgClassName="h-12 w-12 shrink-0 rounded-sm border border-slate-200 object-contain bg-white p-1"
              />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
                  Student Section
                </span>
                <span className="text-sm font-semibold text-[#0B192C]">{organization.name}</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 md:px-6">
              <OptimizedPicture
                avifSrc="/assets/optimized/crescent-logo.avif"
                webpSrc="/assets/optimized/crescent-logo.webp"
                fallbackSrc="/assets/branding/crescent-logo.png"
                alt="B.S. Abdur Rahman Crescent Institute of Science and Technology logo"
                width={352}
                height={96}
                loading="eager"
                imgClassName="h-10 w-auto shrink-0 object-contain"
              />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
                  Host Institution
                </span>
                <span className="text-xs font-semibold text-[#0B192C] leading-snug block">
                  {organization.institution}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 md:pl-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-slate-50 text-[#0B192C]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">
                  Academic Department
                </span>
                <span className="text-sm font-semibold text-[#0B192C]">
                  {organization.department}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED EVENT ARCHIVE: INDUSTRIX 2026 */}
      <section className="bg-blueprint-light border-b border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="01 // FEATURED EVENT ARCHIVE"
            title="INDUSTRIX 2026"
            description="National-level industry-collaborated hackathon hosted by the ASME BSACIST Student Section in association with the Department of Mechanical Engineering."
            action={
              <ButtonLink to="/events/industrix-2026" variant="primary">
                View event archive
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            }
          />

          <div className="mt-8 grid gap-8 rounded-sm border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-sm border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <OptimizedPicture
                avifSrc="/assets/optimized/industrix-emblem.avif"
                webpSrc="/assets/optimized/industrix-emblem.webp"
                fallbackSrc="/assets/events/industrix/industrix logo png.png"
                alt="INDUSTRIX 2026 official emblem"
                width={900}
                height={900}
                loading="lazy"
                imgClassName="max-h-56 w-auto object-contain"
              />
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-500" aria-hidden="true" />
                {featuredStatus === 'past' ? 'Completed • Past Event Archive' : 'Upcoming'}
              </span>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-3 text-xs font-mono text-slate-600">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-slate-100 px-2.5 py-1 text-slate-800 tabular-nums">
                  <Calendar className="h-3.5 w-3.5 text-[#C8102E]" aria-hidden="true" />
                  Held {featuredEvent.displayDate}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-slate-100 px-2.5 py-1 text-slate-800">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  Seminar Hall, MS Block, 3rd Floor
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Held on 12 November 2026, INDUSTRIX 2026 challenged student teams across two
                dedicated engineering tracks—an{' '}
                <strong>Industry-based Hackathon (12 problem statements)</strong> and an{' '}
                <strong>Industrial Safety-based Hackathon (8 problem statements)</strong>—evaluated
                against a structured 100-mark engineering rubric.
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-sm border border-slate-200 bg-slate-50 p-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#125291] font-semibold">
                    Track 01
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-[#0B192C]">
                    Industry-based Hackathon
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Polymer materials, foundry sand reuse, optical sensing, conveyor tracking, Scope
                    3 &amp; CO₂ capture, SME digitization.
                  </p>
                </div>
                <div className="rounded-sm border border-slate-200 bg-slate-50 p-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#C8102E] font-semibold">
                    Track 02
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-[#0B192C]">
                    Industrial Safety-based Hackathon
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Machine guarding, vehicle-pedestrian safety, confined-space protocols, electrical
                    panel hazards, predictive monitoring.
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <ButtonLink to="/events/industrix-2026" variant="secondary">
                  Inspect full event archive &amp; problem statements
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITY AREAS */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="02 // PROGRAM PILLARS"
            title="Core Activity Areas"
            description="The student section structures its engineering engagement around six core program categories open to students at BSACIST."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activityAreas.map((area) => (
              <article
                key={area.id}
                className="flex flex-col justify-between rounded-sm border border-slate-200 bg-slate-50/60 p-6 hover:border-slate-400 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-white">
                      {activityIconMap[area.id]}
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">{area.code}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0B192C]">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{area.description}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-4">
                  {area.focusAreas.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm bg-white border border-slate-200 px-2 py-0.5 font-mono text-[10px] text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST UPDATES (hidden automatically when empty) */}
      {latestUpdates.length > 0 ? (
        <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              code="03 // SECTION LOG"
              title="Latest Updates"
              description="Verified announcements and archive status updates from the student section."
            />

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {latestUpdates.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-[#C8102E] font-semibold uppercase tracking-wider">
                        {item.category}
                      </span>
                      <span className="text-slate-500 tabular-nums">{item.displayDate}</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold text-[#0B192C]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100">
                    <Link
                      to={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B192C] hover:text-[#C8102E] transition-colors"
                    >
                      {item.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* INSTITUTIONAL CONTEXT + SITE DIRECTORY */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center mb-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-slate-200 bg-slate-50">
                <OptimizedPicture
                  avifSrc="/assets/optimized/mech-building.avif"
                  webpSrc="/assets/optimized/mech-building.webp"
                  fallbackSrc="/assets/campus/DEPARTMENT OF MECHANICAL ENGINEERING.png"
                  alt="Architectural illustration of the School of Mechanical Sciences building at B.S. Abdur Rahman Crescent Institute of Science and Technology"
                  width={973}
                  height={743}
                  loading="lazy"
                  imgClassName="w-full h-auto object-cover"
                />
              </div>
              <p className="mt-2.5 font-mono text-[11px] text-slate-500">
                School of Mechanical Sciences • B.S. Abdur Rahman Crescent Institute of Science and
                Technology, Chennai
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-500">
                <span className="h-1.5 w-1.5 bg-[#C8102E]" aria-hidden="true" />
                04 // INSTITUTIONAL HOME
              </span>
              <h2 className="text-2xl font-bold text-[#0B192C] sm:text-3xl">
                Rooted in Mechanical Sciences at Crescent
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Supported by the {organization.department} and Faculty Coordinator{' '}
                <strong className="font-semibold text-[#0B192C]">
                  {siteContent.advisor.name}
                </strong>
                , the student section provides a collaborative forum for engineering design,
                peer learning, and industry-oriented problem solving.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <ButtonLink to="/team" variant="primary">
                  Meet the Leadership
                </ButtonLink>
                <ButtonLink to="/contact" variant="secondary">
                  Contact the Section
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Complete site directory links */}
          <div className="border-t border-slate-200 pt-12">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 mb-6">
              Explore All Section Pages
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {directoryCards.map((card) => (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group flex flex-col justify-between rounded-sm border border-slate-200 bg-slate-50/70 p-4 hover:border-[#0B192C] hover:bg-white transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                      <span>{card.code}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#C8102E] transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-[#0B192C]">{card.title}</h3>
                    <p className="mt-1 text-xs text-slate-600">{card.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
