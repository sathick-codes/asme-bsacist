import React from 'react';
import { Mail, UserCheck } from 'lucide-react';
import { LeadershipMember } from '../data/siteContent';

interface LeadershipCardProps {
  member: LeadershipMember;
  isAdvisor?: boolean;
}

function getInitials(name: string): string {
  return name
    .replace(/^(Dr\.|Mr\.|Ms\.|Prof\.)\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export const LeadershipCard: React.FC<LeadershipCardProps> = ({ member, isAdvisor = false }) => {
  const initials = getInitials(member.name);

  return (
    <article
      className={`flex flex-col justify-between rounded-sm border p-5 transition-colors ${
        isAdvisor
          ? 'border-[#0B192C]/30 bg-white shadow-xs'
          : 'border-slate-200 bg-white hover:border-slate-400'
      }`}
    >
      <div>
        <div className="flex items-start gap-4">
          {member.portrait ? (
            <img
              src={member.portrait}
              alt={`${member.name} — ${member.role}`}
              width={64}
              height={64}
              loading="lazy"
              style={member.objectPosition ? { objectPosition: member.objectPosition } : undefined}
              className="h-16 w-16 shrink-0 rounded-sm border border-slate-200 object-cover"
            />
          ) : (
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border font-mono text-sm font-semibold tracking-wider ${
                isAdvisor
                  ? 'border-[#0B192C] bg-[#0B192C] text-white'
                  : 'border-slate-200 bg-slate-100 text-[#0B192C]'
              }`}
              aria-hidden="true"
            >
              {initials}
            </div>
          )}

          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C8102E]">
              {isAdvisor ? <UserCheck className="h-3.5 w-3.5" aria-hidden="true" /> : null}
              {member.role}
            </span>
            <h3 className="mt-1 text-lg font-bold text-[#0B192C] leading-snug">{member.name}</h3>
            {isAdvisor ? (
              <p className="mt-1 text-xs text-slate-600">
                Department of Mechanical Engineering, BSACIST
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {member.email ? (
        <div className="mt-4 border-t border-slate-100 pt-3">
          <a
            href={`mailto:${member.email}`}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-[#0B192C] break-all transition-colors"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span>{member.email}</span>
          </a>
        </div>
      ) : (
        <div className="mt-4 border-t border-slate-100 pt-3">
          <span className="font-mono text-[11px] text-slate-400">
            Official inquiries via section email
          </span>
        </div>
      )}
    </article>
  );
};
