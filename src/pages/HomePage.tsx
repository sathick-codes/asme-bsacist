import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, FileText, Trophy } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ButtonLink } from '../components/ButtonLink';
import { OptimizedPicture } from '../components/OptimizedPicture';
import { SectionHeader } from '../components/SectionHeader';
import { updates } from '../data/updates';
import { industrixPreviewPhotos, photoSrc, teamPhoto } from '../data/gallery';
import { siteContent } from '../data/siteContent';

const stats = [
  { icon: Users, value: '100+', label: 'participants registered and completed INDUSTRIX 2026' },
  { icon: FileText, value: '20', label: 'industry problem statements across two tracks' },
  { icon: Trophy, value: '8', label: 'technical competitions planned next' },
];

export const HomePage: React.FC = () => {
  const { organization } = siteContent;
  const preview = industrixPreviewPhotos;
  const latest = updates.slice(0, 3);

  return (
    <>
      <PageMeta
        title="Home"
        description="ASME BSACIST Student Section, Department of Mechanical Engineering, B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai."
      />

      {/* Hero */}
      <section className="bg-blueprint-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-slate-300">{organization.department}, Crescent Institute of Science and Technology</p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Engineering ideas.
              <br />
              Building what&rsquo;s next.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300">
              The ASME BSACIST Student Section brings mechanical engineering students together through national
              hackathons, technical competitions, guest lectures and hands-on design work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/events" variant="accent" size="lg">
                See INDUSTRIX 2026
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to="/about" variant="outline-light" size="lg">
                Meet the team
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure>
              <OptimizedPicture
                webpSrc={teamPhoto.src}
                fallbackSrc={teamPhoto.fallback}
                alt={teamPhoto.alt}
                width={teamPhoto.width}
                height={teamPhoto.height}
                loading="eager"
                imgClassName="mx-auto aspect-[11/12] max-h-[560px] w-full rounded-sm border border-white/20 object-cover shadow-xl"
              />
              <figcaption className="mt-3 text-sm text-slate-300">The 2026 ASME BSACIST Student Section team.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-px bg-slate-200 sm:grid-cols-3">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-start gap-4 bg-white px-6 py-7 sm:px-8">
              <Icon className="mt-1 h-5 w-5 shrink-0 text-[#C8102E]" aria-hidden="true" />
              <div>
                <p className="font-display text-3xl font-bold text-[#0B192C] tabular-nums">{value}</p>
                <p className="mt-1 text-sm leading-snug text-slate-600">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INDUSTRIX */}
      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <OptimizedPicture
              avifSrc="/assets/optimized/industrix-wordmark.avif"
              webpSrc="/assets/optimized/industrix-wordmark.webp"
              fallbackSrc="/assets/events/industrix/industrix logo (1).png"
              alt="INDUSTRIX wordmark"
              width={1200}
              height={191}
              imgClassName="h-auto w-full max-w-md"
            />
            <h2 className="mt-6 text-2xl font-bold text-[#0B192C] sm:text-3xl">
              A national-level hackathon, run by students, built on real industry problems
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              On 12 November 2026 the section hosted INDUSTRIX at the MS Block Seminar Hall. More than 100 participants
              registered and completed two tracks: the Industry-based Hackathon and the Industrial Safety-based Hackathon.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to="/events" variant="primary">Read the event report</ButtonLink>
              <ButtonLink to="/gallery" variant="secondary">View photographs</ButtonLink>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {preview.map((photo, i) => (
              <img
                key={photo.id}
                src={photoSrc(photo, 500)}
                alt={photo.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`aspect-square w-full rounded-sm bg-slate-200 object-cover object-top ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Updates */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="LATEST"
            title="Latest updates"
            action={
              <Link to="/updates" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#125291] hover:text-[#0B192C]">
                All updates <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {latest.map((u) => (
              <article key={u.id} className="flex flex-col rounded-sm border border-slate-200 p-5">
                <p className={`text-xs font-semibold ${u.status === 'Coming soon' ? 'text-amber-700' : 'text-emerald-700'}`}>
                  {u.status}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#0B192C]">{u.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{u.summary}</p>
                <p className="mt-4 text-xs text-slate-500">{u.displayDate}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
