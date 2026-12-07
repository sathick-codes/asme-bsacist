import rawSiteContent from '../../content/site-content.json';

export interface OrganizationInfo {
  name: string;
  institution: string;
  location: string;
  department: string;
  official_email: string;
  linkedin: string;
  instagram: string;
}

export interface AdvisorInfo {
  name: string;
  role: string;
}

export interface LeadershipMember {
  role: string;
  name: string;
  email: string;
  portrait?: string;
  objectPosition?: string;
}

export interface FeaturedEventSummary {
  name: string;
  description: string;
  date: string;
  venue: string;
  status_as_of_2026_12_07: string;
  tracks: string[];
  partners_mentioned_in_prior_material: string[];
}

export interface SiteContent {
  organization: OrganizationInfo;
  advisor: AdvisorInfo;
  leadership: LeadershipMember[];
  featured_event: FeaturedEventSummary;
  assets_status: {
    team_photographs: string;
    event_photographs: string;
    student_roster: string;
  };
}

export const siteContent = rawSiteContent as SiteContent;

export function getConfirmedLeadership(): LeadershipMember[] {
  return siteContent.leadership.filter((member) => member.name.trim().length > 0);
}

export function getUnassignedLeadershipRoles(): string[] {
  return siteContent.leadership
    .filter((member) => member.name.trim().length === 0)
    .map((member) => member.role);
}
