import React from 'react';
import { Shield, Info } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import { LeadershipCard } from '../components/LeadershipCard';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import {
  siteContent,
  getConfirmedLeadership,
  getUnassignedLeadershipRoles,
} from '../data/siteContent';
import { teamBannerMedia } from '../data/gallery';

export const LeadershipPage: React.FC = () => {
  const confirmedOfficers = getConfirmedLeadership();
  const unassignedRoles = getUnassignedLeadershipRoles();
  const { advisor } = siteContent;

  return (
    <>
      <PageMeta
        title="Leadership"
        description="Faculty advisor and confirmed student leadership roster of the ASME BSACIST Student Section."
      />

      <PageBanner
        code="SECTION 02 // LEADERSHIP"
        title="Faculty Advisor & Student Leadership"
        description="Confirmed leadership roster published directly from the verified section record."
        breadcrumbs={[{ label: 'Leadership' }]}
      />

      {/* Team Group Photograph Banner */}
      <section className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {teamBannerMedia.src ? (
            <figure className="overflow-hidden rounded-sm border border-slate-200 bg-slate-50">
              <img
                src={teamBannerMedia.src}
                alt={teamBannerMedia.alt}
                style={{ objectPosition: teamBannerMedia.objectPosition }}
                className="max-h-[460px] w-full object-cover"
              />
              <figcaption className="border-t border-slate-200 bg-white px-5 py-3 text-xs text-slate-600">
                {teamBannerMedia.caption}
              </figcaption>
            </figure>
          ) : (
            <MediaPlaceholder
              code="TEAM BANNER // AWAITING GROUP PHOTOGRAPH"
              title="Official Full-Team Group Photograph Pending"
              description="Per the Photo Intake Checklist, one high-resolution full-team group photograph will be displayed here once approved Drive photos are added and publish permissions are verified."
              folderHint="public/assets/team/"
              aspectClass="min-h-[240px]"
            />
          )}
        </div>
      </section>

      {/* Faculty Advisor */}
      <section className="bg-blueprint-light border-b border-slate-200 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="FACULTY GUIDANCE"
            title="Faculty Coordinator"
            description="Institutional advisor overseeing the ASME BSACIST Student Section."
          />

          <div className="mt-8 max-w-md">
            <LeadershipCard
              member={{
                role: advisor.role,
                name: advisor.name,
                email: '',
              }}
              isAdvisor
            />
          </div>
        </div>
      </section>

      {/* Confirmed Student Leadership */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            code="STUDENT EXECUTIVE ROSTER"
            title="Confirmed Student Officers"
            description="Only confirmed officers with approved public listings are displayed below."
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {confirmedOfficers.map((officer) => (
              <LeadershipCard key={`${officer.role}-${officer.name}`} member={officer} />
            ))}
          </div>

          {unassignedRoles.length > 0 ? (
            <div className="mt-8 rounded-sm border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 shrink-0 text-[#125291] mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#0B192C]">
                    Additional Officer Roles Pending Confirmation
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    The following roles in <code className="font-mono">content/site-content.json</code>{' '}
                    are currently blank and will be published once confirmed:{' '}
                    <span className="font-medium text-slate-800">{unassignedRoles.join(', ')}</span>.
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {/* Member Roster Privacy Notice */}
          <div className="mt-6 rounded-sm border border-slate-200 bg-[#0B192C] p-6 text-slate-200">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-white">Student Roster &amp; Contact Privacy</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  The detailed student membership spreadsheet is maintained privately for internal
                  administration only. Personal student emails, phone numbers, and unconfirmed
                  member counts are intentionally excluded from public pages. An approved aggregate
                  membership count can be added once verified.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
