export interface ActivityArea {
  id: string;
  code: string;
  title: string;
  description: string;
  focusAreas: string[];
}

/**
 * Core program pillars of the student section.
 * Framed as activity areas without claiming unverified past events.
 */
export const activityAreas: ActivityArea[] = [
  {
    id: 'technical-talks',
    code: 'ACT-01',
    title: 'Technical Talks & Seminars',
    description:
      'Guest lectures and technical sessions connecting students with mechanical engineering faculty, researchers, and industry practitioners.',
    focusAreas: ['Industry Insights', 'Engineering Standards', 'Career Pathways'],
  },
  {
    id: 'workshops',
    code: 'ACT-02',
    title: 'Hands-on Workshops',
    description:
      'Skill-building modules focused on CAD modelling, engineering simulation, manufacturing workflows, and technical documentation.',
    focusAreas: ['CAD & Design', 'Simulation', 'Applied Tooling'],
  },
  {
    id: 'design-competitions',
    code: 'ACT-03',
    title: 'Design Competitions & Hackathons',
    description:
      'Structured engineering challenges—such as the INDUSTRIX 2026 national-level hackathon—where teams solve practical industrial problems.',
    focusAreas: ['Problem Solving', 'Root-Cause Analysis', 'Technical Pitching'],
  },
  {
    id: 'industry-engagement',
    code: 'ACT-04',
    title: 'Industry Engagement',
    description:
      'Collaborative problem statements, technical reviews, and industry-academia dialogue around manufacturing and workplace safety.',
    focusAreas: ['Industrial Challenges', 'Safety Engineering', 'Plant Readiness'],
  },
  {
    id: 'student-projects',
    code: 'ACT-05',
    title: 'Student Engineering Projects',
    description:
      'Team-based prototyping, design iterations, and interdisciplinary applied engineering initiatives across mechanical and allied domains.',
    focusAreas: ['Prototyping', 'Mechatronics', 'Materials & Sustainability'],
  },
  {
    id: 'outreach',
    code: 'ACT-06',
    title: 'Student Outreach & Community',
    description:
      'Peer mentorship, cross-department collaboration, and open participation welcoming students across the Crescent campus.',
    focusAreas: ['Open Participation', 'Peer Learning', 'Knowledge Sharing'],
  },
];
