export interface UpdateEntry {
  id: string;
  date: string;
  displayDate: string;
  category: 'Event Archive' | 'Media Intake' | 'Section Notice';
  title: string;
  summary: string;
  href: string;
  ctaLabel: string;
}

/**
 * Verified updates only. Leave array empty to hide the updates band automatically.
 */
export const latestUpdates: UpdateEntry[] = [
  {
    id: 'industrix-2026-archive',
    date: '2026-11-12',
    displayDate: 'Held 12 Nov 2026',
    category: 'Event Archive',
    title: 'INDUSTRIX 2026 Event Archive Published',
    summary:
      'Documentation from the Industry-Collaborated National-Level Hackathon—covering the 20 problem statements across IBH and ISBH tracks, schedule, and rubric—is now archived.',
    href: '/events/industrix-2026',
    ctaLabel: 'Open archive',
  },
  {
    id: 'media-roster-intake',
    date: '2026-12-07',
    displayDate: 'Status • 7 Dec 2026',
    category: 'Media Intake',
    title: 'Event & Team Photograph Archive Pending Upload',
    summary:
      'Approved team portraits, INDUSTRIX 2026 photographs, and student project records will be published once the official Drive collections and permissions are verified.',
    href: '/gallery',
    ctaLabel: 'View gallery status',
  },
];
