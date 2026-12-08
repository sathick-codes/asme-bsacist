import React from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { leaders, interestMix } from '../data/leadership';
import { plannedEvents } from '../data/plannedEvents';

export const NewsletterPage: React.FC = () => {
  const chair = leaders.find((l) => l.asmeRole === 'Chair');
  const top = interestMix.slice(0, 3);

  return (
    <>
      <PageMeta
        title="Newsletter"
        description="ASME BSACIST newsletter, Issue 01 (December 2026): INDUSTRIX 2026 recap, the leadership team and what is planned next."
      />
      <PageBanner
        code="NEWSLETTER"
        title="The ASME BSACIST Newsletter"
        description="Issue 01, December 2026. A short read on what the section did, who runs it and what comes next."
        breadcrumbs={[{ label: 'Newsletter' }]}
      />

      <article className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-14 px-4 text-base leading-relaxed text-slate-700 sm:px-6 lg:px-8">
          <section>
            <h2 className="text-2xl font-bold text-[#0B192C]">From the Chair&rsquo;s desk</h2>
            <p className="mt-4">
              This term the section stopped talking about running a national event and ran one. INDUSTRIX 2026 put
              student teams in front of problems that plants and companies are still solving, and more than a hundred
              of you took them on. {chair ? `${chair.name}, our Chair, opened the day with the welcome address, ` : ''}
              and the volunteers behind the scenes kept the programme on time.
            </p>
            <p className="mt-4">
              The next step is consistency: more competitions, more guest lectures and a team that meets regularly.
              This newsletter will be one of the ways we keep that record.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B192C]">INDUSTRIX 2026 in brief</h2>
            <p className="mt-4">
              On 12 November 2026 the MS Block Seminar Hall hosted two tracks side by side. In the Industry-based
              Hackathon, teams worked on twelve problem statements covering waste-sand reuse, conveyor-belt tracking,
              carbon-capture design and rubber-hose defects, among others. In the Industrial Safety-based Hackathon,
              eight statements asked for safer guarding, ergonomics, confined-space and electrical-panel solutions.
            </p>
            <p className="mt-4">
              The opening session was addressed by Dr. V. Muralidharan, Head of the Department of Mechanical
              Engineering, with felicitation by Dr. H. Siddhi Jailani, Dean of the School of Mechanical Sciences.
              Submissions were judged on a 100-mark rubric weighted most heavily towards technical soundness.
            </p>
            <p className="mt-4">
              <Link to="/events" className="font-semibold text-[#125291] hover:underline">Full event report</Link>
              {' · '}
              <Link to="/gallery" className="font-semibold text-[#125291] hover:underline">Photographs</Link>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B192C]">Meet the team</h2>
            <p className="mt-4">
              Our faculty advisor is Dr. M. Thirumurugan. The student officers are Sathick A. S. (Chair), Kowshika T
              (Vice-Chair), Ahamed Ibrahim Mohamed Haniffa (Secretary) and Fawwaz S (Treasurer), joined by Mohamed
              Abdulla J (Public Relations), Raiyan Abdul Hakeem (Event Coordinator) and Mohamed Riyadh S (Student
              Coordinator).
            </p>
            <p className="mt-4">
              <Link to="/about#team" className="font-semibold text-[#125291] hover:underline">More about the leadership</Link>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B192C]">What our members care about</h2>
            <p className="mt-4">
              Members pick an ASME technical division as their area of interest. The top three right now are{' '}
              {top.map((t, i) => (
                <span key={t.label}>
                  {t.label} ({t.count}){i < top.length - 2 ? ', ' : i === top.length - 2 ? ' and ' : ''}
                </span>
              ))}
              . That mix shapes the competitions we plan: robotics and design lead the list, so expect them in the
              calendar.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B192C]">Coming up</h2>
            <p className="mt-4">
              Eight competitions are planned, dates to be announced: {plannedEvents.map((e) => e.name).join(', ')}.
              A guest lecture and a team meeting are also being scheduled; watch the{' '}
              <Link to="/updates" className="font-semibold text-[#125291] hover:underline">Updates</Link> page.
            </p>
          </section>

          <section className="rounded-sm border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-bold text-[#0B192C]">Engineer&rsquo;s corner: strength-to-weight ratio</h2>
            <p className="mt-3">
              BridgeIt, one of our planned competitions, ranks bridges by strength-to-weight ratio: the load a
              structure carries divided by its own mass. A heavy bridge that holds a lot is not automatically a
              good design. A light one that holds almost as much is better.
            </p>
            <p className="mt-3">
              The practical lesson is that material belongs only where the load path needs it. Trusses beat solid
              blocks for exactly this reason: they move force through slender members in tension and compression and
              leave the rest empty. When you build your entry, find the load path first, then remove everything
              that is not on it.
            </p>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-[#0B192C]">Write for the next issue</h2>
            <p className="mt-3">
              Built something, won something, read a good paper? Send two or three lines to the section email from
              the <Link to="/contact" className="font-semibold text-[#125291] hover:underline">Contact</Link> page and it
              may appear in Issue 02.
            </p>
          </section>
        </div>
      </article>
    </>
  );
};
