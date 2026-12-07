export interface AchievementRecord {
  id: string;
  year: string;
  category: 'Verified Section Milestone' | 'Awaiting Confirmation';
  title: string;
  description: string;
  verified: boolean;
}

export const achievementsList: AchievementRecord[] = [
  {
    id: 'milestone-industrix-2026',
    year: 'Nov 2026',
    category: 'Verified Section Milestone',
    title: 'Organized INDUSTRIX 2026 National-Level Hackathon',
    description:
      'Conducted the industry-collaborated hackathon on 12 November 2026 at the MS Block Seminar Hall in association with the Department of Mechanical Engineering, featuring 20 structured problem statements across Industry-based and Industrial Safety-based tracks.',
    verified: true,
  },
  {
    id: 'placeholder-competitions',
    year: 'Pending',
    category: 'Awaiting Confirmation',
    title: 'Competition Outcomes & Student Awards',
    description:
      'Verified winner announcements from INDUSTRIX 2026 and external ASME/inter-collegiate student engineering competitions will be published here once official result records are approved.',
    verified: false,
  },
  {
    id: 'placeholder-publications',
    year: 'Pending',
    category: 'Awaiting Confirmation',
    title: 'Technical Publications & Recognitions',
    description:
      'Reserved for verified student research publications, patents, and official ASME section recognitions as documentation is confirmed.',
    verified: false,
  },
];
