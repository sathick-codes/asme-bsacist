export interface AchievementRecord {
  id: string;
  year: string;
  title: string;
  description: string;
  stat?: { value: string; label: string };
}

/** Only verified section achievements. Student award entries get added here once results are confirmed. */
export const achievementsList: AchievementRecord[] = [
  {
    id: 'archive-2017-2023',
    year: '2017–2023',
    title: 'Ran a steady programme of lectures, workshops and webinars',
    description:
      'The section and its faculty coordinator have organised guest lectures from NIT Trichy, NIT Surathkal and E-JUST, workshops with EQuad, ICT Academy and ARK Infosolutions, and webinars with ISRO and BITS Pilani speakers.',
    stat: { value: '12', label: 'documented events' },
  },
  {
    id: 'industrix-2026',
    year: 'Nov 2026',
    title: 'Organised INDUSTRIX 2026, a national-level hackathon',
    description:
      'Student members planned and ran the industry-collaborated hackathon on 12 November 2026 in association with the Department of Mechanical Engineering. 100+ participants registered and completed it across two tracks, working on 20 problem statements from industry.',
    stat: { value: '100+', label: 'participants' },
  },
  {
    id: 'industry-problem-statements',
    year: 'Nov 2026',
    title: 'Brought real industry problems to campus',
    description:
      'Participants worked on real problem statements drawn from industry compendiums, with companies including HL Mando, Thejo Engineering, Polyhose, Oxlera, JSW and Trentar, across manufacturing, sustainability and safety.',
    stat: { value: '20', label: 'problem statements' },
  },
  {
    id: 'team-2026',
    year: '2026',
    title: 'Formed the 2026 ASME BSACIST team',
    description:
      'A faculty advisor, four ASME officers and three additional student leaders now run the section, supported by an executive body of student members across all years of the department.',
    stat: { value: '8', label: 'leaders' },
  },
  {
    id: 'planned-roadmap',
    year: '2026–27',
    title: 'Lined up eight technical competitions',
    description:
      'Student members mapped each planned event to an ASME technical division: Bottle Rocketry, Glidovia, BridgeIt, Micro-Mouse, ASME Quiz, Thermal Wars, ASME DesignX and Line Follower.',
    stat: { value: '8', label: 'events planned' },
  },
];
