export type GalleryCategory = 'all' | 'events' | 'workshops' | 'team' | 'projects' | 'campus';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: string;
  caption: string;
  date: string;
  avifSrc?: string;
  webpSrc?: string;
  fallbackSrc: string;
  width: number;
  height: number;
  objectPosition?: string;
  alt: string;
}

/**
 * Simple gallery manifest.
 * Add approved high-resolution photos under public/assets/<category>/ and register entries below.
 * Never add unverified stock imagery or unconsented student photos.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'campus-mech-block',
    category: 'campus',
    title: 'School of Mechanical Sciences — BSACIST',
    caption:
      'Architectural illustration of the School of Mechanical Sciences block at B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai.',
    date: 'Supplied Asset',
    avifSrc: '/assets/optimized/mech-building.avif',
    webpSrc: '/assets/optimized/mech-building.webp',
    fallbackSrc: '/assets/campus/DEPARTMENT OF MECHANICAL ENGINEERING.png',
    width: 1400,
    height: 1050,
    objectPosition: 'center center',
    alt: 'Architectural illustration of the School of Mechanical Sciences building at B.S. Abdur Rahman Crescent Institute of Science and Technology',
  },
];

export const galleryCategories: { key: GalleryCategory; label: string; folderHint?: string }[] = [
  { key: 'all', label: 'All Media' },
  { key: 'events', label: 'Events', folderHint: 'public/assets/events/' },
  { key: 'workshops', label: 'Workshops', folderHint: 'public/assets/events/' },
  { key: 'team', label: 'Team', folderHint: 'public/assets/team/' },
  { key: 'projects', label: 'Projects', folderHint: 'public/assets/projects/' },
  { key: 'campus', label: 'Campus', folderHint: 'public/assets/campus/' },
];

/**
 * Optional primary team banner path.
 * Once an approved full-team group photograph is added to public/assets/team/,
 * set `src` below (and optionally `objectPosition` for mobile crops).
 */
export const teamBannerMedia: {
  src: string | null;
  alt: string;
  caption: string;
  objectPosition: string;
} = {
  src: null,
  alt: 'ASME BSACIST Student Section team group photograph',
  caption: 'Official ASME BSACIST Student Section team photograph.',
  objectPosition: 'center center',
};
