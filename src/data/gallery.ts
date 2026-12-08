/**
 * INDUSTRIX 2026 curated & sorted photo gallery.
 *
 * Selected, verified photographs from the two shared Google Drive folders:
 *   - INDUSTRIX ASME EVENT PICTURES (Alx(image ))
 *   - Industrix 1.0
 *
 * Sorted into: inauguration | event | presentations | valedictory | groups
 * WebP copies are stored locally under public/assets/gallery/ for fast, rate-limit-free loading.
 */
export type GallerySection = 'inauguration' | 'event' | 'presentations' | 'valedictory' | 'groups';

export const gallerySections: { key: GallerySection; label: string; blurb: string }[] = [
  { key: 'inauguration', label: 'Inauguration', blurb: 'Dais seating, welcome address, inaugural remarks and guest felicitation.' },
  { key: 'event', label: 'Throughout the event', blurb: 'Participating teams collaborating inside the MS Block Seminar Hall on 12 November 2026.' },
  { key: 'presentations', label: 'Team presentations', blurb: 'Teams presenting solutions and safety posters during evaluation.' },
  { key: 'valedictory', label: 'Valedictory', blurb: 'Certificate presentation and closing recognition on stage.' },
  { key: 'groups', label: 'Group photos', blurb: 'Organisers, faculty leadership, and participants together.' },
];

export interface GalleryPhoto {
  file: string;
  driveId: string;
  section: GallerySection;
  local: string;
  caption: string;
}

const p = (file: string, driveId: string, section: GallerySection, caption: string): GalleryPhoto => ({
  file,
  driveId,
  section,
  local: `/assets/gallery/${file}.webp`,
  caption,
});

export const galleryPhotos: GalleryPhoto[] = [
  // Inauguration
  p('IMG_5273', '1u8kk5lXx7ZKL_1zcyC-C8-Lnimp1_qIn', 'inauguration', 'Dignitaries, faculty, and student leadership on the opening dais.'),
  p('IMG_5298', '17U_VhW_nn3p0YBxAriBgJ6T0E-WmFLzH', 'inauguration', 'Welcome address delivered at the INDUSTRIX 2026 inauguration.'),
  p('IMG_5277', '1hEr3dYcjLfjmWyRkpeQUCx8yJmE6AjlW', 'inauguration', 'Inaugural session remarks from the podium.'),
  p('IMG_6002', '1K0UEIL0_GKsQRJXWdwSR4y3as7y6M2QT', 'inauguration', 'Guest address during the opening ceremony.'),
  p('IMG_6030', '1JrTNjXQAkKl3jVkyLN_AUBWTzwW51cZR', 'inauguration', 'Felicitation of the industry guest on stage.'),

  // Throughout the event
  p('IMG_6010', '18DM3fDxgWzc09qAJXUjIqxPPEkj5aO4-', 'event', 'Faculty, evaluators, and teams assembled inside the MS Block Seminar Hall.'),
  p('IMG_6012', '1gA9pt5DTZ6rsGCAdiHCuTWY3mqh8GBx-', 'event', 'Participants seated across the Seminar Hall during hackathon proceedings.'),
  p('IMG_5276', '142vzO24ARiU_IdqdlGJGl-Wpm9sQ8D6q', 'event', 'Student participants taking notes and preparing submissions.'),

  // Team presentations
  p('IMG_5326', '1-cFwy_2jRqLj_fTsHy_-IzhD3mkdc7bl', 'presentations', 'Team presenting their proposed solution on stage.'),
  p('IMG_5364', '1NwXhn-aOoB0Wg31nAu6Lk96YiBRBedOf', 'presentations', 'Industrial Safety-based Hackathon (ISBH) poster session in MS Block.'),

  // Valedictory
  p('IMG_6047', '12WSK3i2lNcvH6ORSSOp5reY5F-vMvAWK', 'valedictory', 'Participating team receiving certificates during the valedictory session.'),
  p('IMG_6048', '1Nn5htZCjMhKt1LjZWcUUPwrjDDrmteDB', 'valedictory', 'Certificate distribution on stage with department leadership.'),
  p('IMG_6053', '13mo2zUG6VZjFIZ5BvwksXXGzR4MhU1oS', 'valedictory', 'Student team honoured on stage at the close of INDUSTRIX 2026.'),
  p('IMG_6058', '1-yqDl0Q4yEf8Mp5R98bF5RSsxuxPjbhO', 'valedictory', 'Participant receiving a certificate of achievement on stage.'),

  // Group photos
  p('IMG_6063', '13C3m9IraqDuA9IlZixk5XwOnOAEjRRgl', 'groups', 'Participants, faculty, and organisers gathered on stage.'),
  p('IMG_6084', '1e_jrbGgxq7S5Ia4yoXgXfrZKRUfnJNer', 'groups', 'ASME BSACIST organising team with faculty and department leadership.'),
  p('IMG_6085', '10iFPR1KKu1KNbRXoLDWqmL9f6DnJNAOq', 'groups', 'Faculty Coordinator, HoD, Dean, and ASME BSACIST student officers.'),
  p('IMG_6092', '1VFpJWeQQy_NKBn3PN08TATLkoVT796Pp', 'groups', 'Student organising team with Faculty Coordinator Dr. M. Thirumurugan.'),
];

export function photoSrc(photo: GalleryPhoto, _width: number): string {
  if (photo.local) return photo.local;
  return `https://drive.google.com/thumbnail?id=${photo.driveId}&sz=w${_width}`;
}

export function photoDriveUrl(photo: GalleryPhoto): string {
  return `https://drive.google.com/file/d/${photo.driveId}/view`;
}

/**
 * Primary team group photograph for the About page.
 */
export const teamPhoto: { driveId: string | null; local?: string; alt: string } = {
  driveId: '10iFPR1KKu1KNbRXoLDWqmL9f6DnJNAOq',
  local: '/assets/team/asme-bsacist-team.webp',
  alt: 'ASME BSACIST Student Section leadership and faculty advisors on stage at BSACIST',
};
