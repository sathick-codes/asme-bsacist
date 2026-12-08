export interface UpdateEntry {
  id: string;
  status: 'Published' | 'Coming soon';
  displayDate: string;
  title: string;
  summary: string;
  href?: string;
  ctaLabel?: string;
}

export const updates: UpdateEntry[] = [
  {
    id: 'guest-lecture',
    status: 'Coming soon',
    displayDate: 'Details will be updated soon',
    title: 'Guest Lecture',
    summary: 'Speaker, topic, date and venue will be announced here as soon as they are confirmed by the section.',
  },
  {
    id: 'team-meeting',
    status: 'Coming soon',
    displayDate: 'Details will be updated soon',
    title: 'Team Meeting',
    summary: 'Agenda and minutes of the section team meeting will be posted here once the meeting details are final.',
  },
  {
    id: 'industrix-recap',
    status: 'Published',
    displayDate: '12 November 2026',
    title: 'INDUSTRIX 2026 completed with 100+ participants',
    summary:
      'The industry-collaborated national-level hackathon ran at the MS Block Seminar Hall with Industry-based and Industrial Safety-based tracks.',
    href: '/events',
    ctaLabel: 'Read the event report',
  },
  {
    id: 'newsletter-01',
    status: 'Published',
    displayDate: 'December 2026',
    title: 'Newsletter, Issue 01 is out',
    summary: 'A recap of INDUSTRIX 2026, the 2026 leadership line-up, and the eight competitions planned next.',
    href: '/newsletter',
    ctaLabel: 'Read the newsletter',
  },
];
