/**
 * Photo gallery, organised into dated chapters.
 *
 * INDUSTRIX 2026 photos are curated, selected, and sorted from the two shared Google Drive folders
 * (INDUSTRIX ASME EVENT PICTURES & Industrix 1.0), saved locally as WebP under public/assets/gallery/.
 * Archive photos (2017–2023) are local files under public/assets/archive/, extracted from the department's
 * event reports. Attendance sheets, certificates with student names and private phone numbers were left out.
 */
export type GalleryType = 'hackathon' | 'lecture' | 'workshop' | 'webinar';

export const galleryTypeLabel: Record<GalleryType, string> = {
  hackathon: 'Hackathon',
  lecture: 'Guest lectures',
  workshop: 'Workshops',
  webinar: 'Webinars & seminars',
};

export interface GalleryPhoto {
  id: string;
  alt: string;
  caption?: string;
  driveId?: string;
  src?: string;
  /** posters and screenshots are shown uncropped */
  fit?: 'cover' | 'contain';
}

export interface GalleryChapter {
  id: string;
  title: string;
  type: GalleryType;
  date: string; // ISO, used for sorting
  displayDate: string;
  summary: string;
  photos: GalleryPhoto[];
}

const g = (file: string, driveId: string, caption: string): GalleryPhoto => ({
  id: file,
  driveId,
  src: `/assets/gallery/${file}.webp`,
  alt: `INDUSTRIX 2026: ${caption}`,
  caption,
});

const a = (slug: string, name: string, alt: string, caption?: string, fit: 'cover' | 'contain' = 'cover'): GalleryPhoto => ({
  id: `${slug}/${name}`,
  src: `/assets/archive/${slug}/${name}.webp`,
  alt,
  caption,
  fit,
});

export const galleryChapters: GalleryChapter[] = [
  {
    id: 'industrix-inauguration',
    title: 'INDUSTRIX 2026: Inauguration',
    type: 'hackathon',
    date: '2026-11-12',
    displayDate: '12 November 2026',
    summary: 'Dais seating, welcome address, inaugural remarks, vote of thanks, and guest felicitation at the MS Block Seminar Hall.',
    photos: [
      g('IMG_5273', '1u8kk5lXx7ZKL_1zcyC-C8-Lnimp1_qIn', 'Dignitaries, faculty, and student leadership on the opening dais'),
      g('IMG_5298', '17U_VhW_nn3p0YBxAriBgJ6T0E-WmFLzH', 'Welcome address delivered at the INDUSTRIX 2026 inauguration'),
      g('IMG_5277', '1hEr3dYcjLfjmWyRkpeQUCx8yJmE6AjlW', 'Inaugural session remarks from the podium'),
      g('IMG_6002', '1K0UEIL0_GKsQRJXWdwSR4y3as7y6M2QT', 'Guest address during the opening ceremony'),
      g('IMG_6033', '1oS2WwYMRYGzbRq9pX0tdaqtR2ewuT8u6', 'Vote of thanks at the opening session'),
      g('IMG_6030', '1JrTNjXQAkKl3jVkyLN_AUBWTzwW51cZR', 'Felicitation of the industry guest on stage'),
    ],
  },
  {
    id: 'industrix-event',
    title: 'INDUSTRIX 2026: Throughout the event',
    type: 'hackathon',
    date: '2026-11-12',
    displayDate: '12 November 2026',
    summary: 'Participating teams collaborating inside the MS Block Seminar Hall on 12 November 2026.',
    photos: [
      g('IMG_6010', '18DM3fDxgWzc09qAJXUjIqxPPEkj5aO4-', 'Faculty, evaluators, and teams assembled inside the MS Block Seminar Hall'),
      g('IMG_6012', '1gA9pt5DTZ6rsGCAdiHCuTWY3mqh8GBx-', 'Participants seated across the Seminar Hall during hackathon proceedings'),
      g('IMG_5276', '142vzO24ARiU_IdqdlGJGl-Wpm9sQ8D6q', 'Student participants taking notes and preparing submissions'),
    ],
  },
  {
    id: 'industrix-presentations',
    title: 'INDUSTRIX 2026: Team presentations',
    type: 'hackathon',
    date: '2026-11-12',
    displayDate: '12 November 2026',
    summary: 'Teams presenting their engineering solutions and safety posters during evaluation.',
    photos: [
      g('IMG_5326', '1-cFwy_2jRqLj_fTsHy_-IzhD3mkdc7bl', 'Team presenting their proposed solution on stage'),
      g('IMG_5364', '1NwXhn-aOoB0Wg31nAu6Lk96YiBRBedOf', 'Industrial Safety-based Hackathon (ISBH) poster session in MS Block'),
    ],
  },
  {
    id: 'industrix-valedictory',
    title: 'INDUSTRIX 2026: Valedictory',
    type: 'hackathon',
    date: '2026-11-12',
    displayDate: '12 November 2026',
    summary: 'Certificate distribution and closing recognition on stage.',
    photos: [
      g('IMG_6047', '12WSK3i2lNcvH6ORSSOp5reY5F-vMvAWK', 'Participating team receiving certificates during the valedictory session'),
      g('IMG_6048', '1Nn5htZCjMhKt1LjZWcUUPwrjDDrmteDB', 'Certificate distribution on stage with department leadership'),
      g('IMG_6053', '13mo2zUG6VZjFIZ5BvwksXXGzR4MhU1oS', 'Student team honoured on stage at the close of INDUSTRIX 2026'),
      g('IMG_6058', '1-yqDl0Q4yEf8Mp5R98bF5RSsxuxPjbhO', 'Participant receiving a certificate of achievement on stage'),
    ],
  },
  {
    id: 'industrix-groups',
    title: 'INDUSTRIX 2026: Group photos',
    type: 'hackathon',
    date: '2026-11-12',
    displayDate: '12 November 2026',
    summary: 'Organisers, faculty leadership, and participants gathered together.',
    photos: [
      g('IMG_6085', '10iFPR1KKu1KNbRXoLDWqmL9f6DnJNAOq', 'Faculty Coordinator, HoD, Dean, and ASME BSACIST student officers'),
      g('IMG_6084', '1e_jrbGgxq7S5Ia4yoXgXfrZKRUfnJNer', 'ASME BSACIST organising team with faculty and department leadership'),
      g('IMG_6063', '13C3m9IraqDuA9IlZixk5XwOnOAEjRRgl', 'Participants, faculty, and organisers gathered on stage'),
      g('IMG_6092', '1VFpJWeQQy_NKBn3PN08TATLkoVT796Pp', 'Student organising team with Faculty Coordinator Dr. M. Thirumurugan'),
    ],
  },
  {
    id: 'drone-ansys-2023',
    title: 'Drone Simulation and Analysis in ANSYS',
    type: 'workshop',
    date: '2023-04-03',
    displayDate: '3 April 2023',
    summary: 'Workshop with ARK Infosolutions and CIIC on simulating drone components in ANSYS.',
    photos: [
      a('drone-ansys-2023', 'group', 'Participants and organisers with the resource persons', 'Group photo with ASME members and participants'),
      a('drone-ansys-2023', 'speakers', 'Speakers being introduced from the lectern', 'Speakers introduction'),
      a('drone-ansys-2023', 'felicitation', 'Guests being felicitated', 'Felicitation of guests'),
      a('drone-ansys-2023', 'lecture', 'The hall during the ANSYS presentation', 'Lecture presentation'),
      a('drone-ansys-2023', 'vote-of-thanks', 'Vote of thanks with the guests seated', 'Vote of thanks'),
      a('drone-ansys-2023', 'poster', 'Invitation poster for the ANSYS drone workshop', 'Invitation poster', 'contain'),
    ],
  },
  {
    id: 'thermoelectric-2022',
    title: 'Nano-Structured Thermoelectric Materials for Energy Harvesting',
    type: 'lecture',
    date: '2022-11-18',
    displayDate: '18 November 2022',
    summary: 'Guest lecture by Dr. S. Kumaran of NIT Tiruchirappalli in the MS Seminar Hall.',
    photos: [
      a('thermoelectric-lecture-2022', 'group', 'The guest with ASME members', 'Group photo, guest and ASME members'),
      a('thermoelectric-lecture-2022', 'guest-introduction', 'Guest introduction on stage', 'Guest introduction'),
      a('thermoelectric-lecture-2022', 'lecture', 'Lecture presentation at the podium', 'Lecture presentation'),
      a('thermoelectric-lecture-2022', 'felicitation', 'Felicitation of the chief guest', 'Felicitation'),
      a('thermoelectric-lecture-2022', 'vote-of-thanks', 'Vote of thanks from the podium', 'Vote of thanks'),
      a('thermoelectric-lecture-2022', 'poster', 'Invitation poster for the lecture', 'Invitation poster', 'contain'),
    ],
  },
  {
    id: 'fusion360-2021',
    title: 'Design Now Workshop using Autodesk Fusion 360',
    type: 'workshop',
    date: '2021-10-27',
    displayDate: '27 October and 4 December 2021',
    summary: 'Online workshop with ICT Academy.',
    photos: [a('fusion360-2021', 'online-session', 'Screenshot of the online Fusion 360 session', 'Online session', 'contain')],
  },
  {
    id: 'equad-2021',
    title: 'Industry 4.0: Industrial Design, Visualization & Conceptualization',
    type: 'workshop',
    date: '2021-10-27',
    displayDate: '27–29 October 2021',
    summary: 'Three-day workshop with EQuad Engineering Services.',
    photos: [
      a('equad-industry40-2021', 'session-1', 'EQuad workshop session', 'Workshop session'),
      a('equad-industry40-2021', 'session-2', 'EQuad workshop session with the resource persons', 'Workshop session'),
      a('equad-industry40-2021', 'session-3', 'EQuad workshop session in the computer lab', 'Computer lab session'),
      a('equad-industry40-2021', 'session-4', 'EQuad workshop session in the computer lab', 'Computer lab session'),
    ],
  },
  {
    id: 'isro-webinar-2021',
    title: 'Role of Mechanical Engineers in ISRO',
    type: 'webinar',
    date: '2021-06-02',
    displayDate: '2021–22 academic year',
    summary: 'Online webinar by a scientist from the U.R. Rao Satellite Centre.',
    photos: [a('isro-webinar-2021', 'title-slide', 'Title slide of the ISRO webinar', 'Webinar title slide', 'contain')],
  },
  {
    id: 'six-sigma-2020',
    title: 'Six Sigma White Belt',
    type: 'webinar',
    date: '2020-05-23',
    displayDate: '23 May 2020',
    summary: 'Online webinar with Vision Excellence.',
    photos: [
      a('six-sigma-2020', 'speaker', 'Dr. Gopal Sivakumar presenting the webinar', 'The speaker presenting', 'contain'),
      a('six-sigma-2020', 'dean-interaction', 'The Dean interacting with the speaker during the webinar', 'The Dean interacting with the speaker', 'contain'),
    ],
  },
  {
    id: 'lean-sigma-2020',
    title: 'Lean Sigma for Career Excellence',
    type: 'webinar',
    date: '2020-03-02',
    displayDate: '2 March 2020',
    summary: 'One-day national seminar for UG and PG students.',
    photos: [
      a('lean-sigma-2020', 'hall-1', 'Lean Sigma seminar in the seminar hall'),
      a('lean-sigma-2020', 'hall-2', 'Lean Sigma seminar in the seminar hall'),
      a('lean-sigma-2020', 'hall-3', 'Lean Sigma seminar in the seminar hall'),
      a('lean-sigma-2020', 'hall-4', 'Lean Sigma seminar in the seminar hall'),
    ],
  },
  {
    id: 'ml-2020',
    title: 'Basics of Machine Learning and Deep Learning',
    type: 'lecture',
    date: '2020-02-11',
    displayDate: '11 February 2020',
    summary: 'Guest lecture by Dr. M. Anandkumar of NIT Surathkal.',
    photos: [
      a('ml-lecture-2020', 'felicitation-1', 'Felicitation of the guest speaker', 'Felicitation'),
      a('ml-lecture-2020', 'felicitation-2', 'Felicitation of the guest speaker', 'Felicitation'),
    ],
  },
  {
    id: 'equad-2020',
    title: 'Industrial Design and Conceptualization',
    type: 'workshop',
    date: '2020-02-04',
    displayDate: '4–5 February 2020',
    summary: 'Two-day workshop with EQuad Engineering Services, about 50 students.',
    photos: [
      a('equad-design-2020', 'session', 'EQuad workshop session', 'Workshop session'),
      a('equad-design-2020', 'certificate-handover', 'A participant receiving a certificate', 'Certificate handover'),
    ],
  },
  {
    id: 'ti-alloys-2019',
    title: 'New Super-elastic Ti-Nb-Ta-Zr Alloys for Bio-medical Applications',
    type: 'lecture',
    date: '2019-09-06',
    displayDate: '6 September 2019',
    summary: 'Invited guest lecture by Prof. Mohamed Gebreel of E-JUST, Egypt.',
    photos: [
      a('ti-alloys-lecture-2019', 'group', 'Faculty and students with the guest speaker', 'Group photo with the guest speaker'),
      a('ti-alloys-lecture-2019', 'lecture', 'Guest lecture presentation', 'Lecture presentation'),
      a('ti-alloys-lecture-2019', 'audience', 'Audience in the seminar hall', 'Audience'),
      a('ti-alloys-lecture-2019', 'speaker-and-audience', 'Guest lecture with the audience', 'Speaker and audience'),
    ],
  },
  {
    id: 'engine-2018',
    title: 'Engine Dismantling and Assembly',
    type: 'workshop',
    date: '2017-09-01',
    displayDate: '2017–18 academic year',
    summary: 'One-day hands-on workshop on overhauling an engine.',
    photos: [
      a('engine-workshop-2018', 'session-1', 'Engine Dismantling and Assembly workshop session'),
      a('engine-workshop-2018', 'session-2', 'Engine Dismantling and Assembly workshop session'),
    ],
  },
];

export function photoSrc(photo: GalleryPhoto, width: number): string {
  if (photo.src) return photo.src;
  return `https://drive.google.com/thumbnail?id=${photo.driveId}&sz=w${width}`;
}

export function photoDriveUrl(photo: GalleryPhoto): string | null {
  return photo.driveId ? `https://drive.google.com/file/d/${photo.driveId}/view` : null;
}

/** Selected photos across INDUSTRIX 2026 chapters for the Home page preview. */
export const industrixPreviewPhotos: GalleryPhoto[] = [
  galleryChapters.find((c) => c.id === 'industrix-event')!.photos[0],
  galleryChapters.find((c) => c.id === 'industrix-event')!.photos[2],
  galleryChapters.find((c) => c.id === 'industrix-presentations')!.photos[0],
  galleryChapters.find((c) => c.id === 'industrix-valedictory')!.photos[0],
  galleryChapters.find((c) => c.id === 'industrix-groups')!.photos[0],
  galleryChapters.find((c) => c.id === 'industrix-groups')!.photos[1],
];

/** The inauguration photo shown on the Events page. */
export const inaugurationPhoto: GalleryPhoto =
  galleryChapters.find((c) => c.id === 'industrix-inauguration')!.photos[0];

/** Cropped team photograph used on Home and About. */
export const teamPhoto = {
  src: '/assets/team/asme-bsacist-team.webp',
  fallback: '/assets/team/asme-bsacist-team.jpg',
  width: 1100,
  height: 1200,
  alt: 'The ASME BSACIST Student Section team posing together in the seminar hall',
};
