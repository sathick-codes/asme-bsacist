/**
 * Archive of earlier ASME student-section events, compiled from the department's activity report
 * (ASME-till22-23.pdf) and the individual event reports for 6 Sep 2019, 18 Nov 2022 and 3 Apr 2023.
 * Student names and attendance sheets from those reports are intentionally not published.
 */
export type PastEventType = 'lecture' | 'workshop' | 'webinar';

export interface PastEvent {
  id: string;
  title: string;
  date: string; // ISO, first day
  displayDate: string;
  academicYear: string;
  type: PastEventType;
  mode: 'On campus' | 'Online';
  speaker?: string;
  partner?: string;
  venue?: string;
  attendance?: string;
  summary: string;
  galleryId?: string;
}

export const pastEventTypeLabel: Record<PastEventType, string> = {
  lecture: 'Guest lecture',
  workshop: 'Workshop',
  webinar: 'Webinar / seminar',
};

export const pastEvents: PastEvent[] = [
  {
    id: 'drone-ansys-2023',
    title: 'Drone Simulation and Analysis in ANSYS',
    date: '2023-04-03',
    displayDate: '3 April 2023',
    academicYear: '2022-23',
    type: 'workshop',
    mode: 'On campus',
    speaker: 'Mr. Deepesh Kumar Singh and Mr. Ganeshvel Rajavel (ARK Infosolutions Pvt Ltd., Chennai); Mr. Ramaiah Chidambaram (CIIC, BSACIST)',
    partner: 'Crescent Innovation Incubation Council (CIIC)',
    venue: 'MS Block, Department of Mechanical Engineering',
    attendance: 'More than 45 students, from Mechanical, Aeronautical, CSE, ECE, EEE and EIE',
    summary:
      'A hands-on workshop showing how ANSYS is used to model drone components and systems, analyse their performance and optimise them. The experts began with an overview of ANSYS features for drone simulation, then demonstrated the modelling. Guests were felicitated by Dr. H. Siddhi Jailani (Dean, School of Mechanical Sciences) and Dr. A. S. Selvakumar (HoD). Participants received certificates.',
    galleryId: 'drone-ansys-2023',
  },
  {
    id: 'thermoelectric-2022',
    title: 'Nano-Structured Thermoelectric Materials for Energy Harvesting',
    date: '2022-11-18',
    displayDate: '18 November 2022',
    academicYear: '2022-23',
    type: 'lecture',
    mode: 'On campus',
    speaker: 'Dr. S. Kumaran, Professor, Dept. of Metallurgical & Materials Engineering, NIT Tiruchirappalli',
    venue: 'MS Seminar Hall, III Floor',
    attendance: 'More than 40 final-year students (2019–2023 batch)',
    summary:
      'A guest lecture in the ASME lecture series. Dr. Kumaran introduced materials and nanomaterials, then explained how thermoelectric materials can harvest energy from the heat produced by everyday products. The HoD and Dean felicitated the guest, and the event was organised by the ASME coordinator Dr. M. Thirumurugan with student members and office bearers.',
    galleryId: 'thermoelectric-2022',
  },
  {
    id: 'isro-webinar-2021',
    title: 'Role of Mechanical Engineers in ISRO',
    date: '2021-06-02',
    displayDate: '2021–22 academic year',
    academicYear: '2021-22',
    type: 'webinar',
    mode: 'Online',
    speaker: 'Mr. P. Aravindram, Scientist/Engineer-SE, U.R. Rao Satellite Centre, ISRO, Bangalore',
    attendance: 'Pre-final and final-year students',
    summary:
      'An online webinar organised by ASME on how mechanical engineers contribute to the work of the Indian Space Research Organisation, including the mechanical elements used in spacecraft hardware.',
    galleryId: 'isro-webinar-2021',
  },
  {
    id: 'equad-industry40-2021',
    title: 'Industry 4.0: Industrial Design, Visualization & Conceptualization',
    date: '2021-10-27',
    displayDate: '27–29 October 2021',
    academicYear: '2021-22',
    type: 'workshop',
    mode: 'On campus',
    partner: 'EQuad Engineering Services Pvt. Ltd.',
    summary: 'A three-day workshop on industrial design, visualization and conceptualization, run in association with EQuad Engineering Services.',
    galleryId: 'equad-industry40-2021',
  },
  {
    id: 'fusion360-2021',
    title: 'Design Now Workshop using Autodesk Fusion 360',
    date: '2021-10-27',
    displayDate: '27 October and 4 December 2021',
    academicYear: '2021-22',
    type: 'workshop',
    mode: 'Online',
    speaker: 'Mr. Mohammed Shereef, Deputy Manager, Design Team, Training & Research, ICT Academy, Chennai',
    partner: 'ICT Academy',
    summary: 'An online workshop over two sessions covering integrated CAD, simulation and CAM in Autodesk Fusion 360, including generative design.',
    galleryId: 'fusion360-2021',
  },
  {
    id: 'bits-webinar-2020',
    title: 'Fluid Structure Interaction: Experimental Studies for Simulating Unsteady Wind Events',
    date: '2020-09-08',
    displayDate: '8 September 2020',
    academicYear: '2020-21',
    type: 'webinar',
    mode: 'Online',
    speaker: 'Dr. G. R. Sabareesh, BITS Pilani, Hyderabad',
    partner: 'BITS Pilani, Hyderabad',
    summary: 'A webinar organised in collaboration with BITS Pilani, Hyderabad, on experimental studies of fluid-structure interaction under unsteady wind loading.',
  },
  {
    id: 'six-sigma-2020',
    title: 'Six Sigma White Belt',
    date: '2020-05-23',
    displayDate: '23 May 2020',
    academicYear: '2019-20',
    type: 'webinar',
    mode: 'Online',
    speaker: 'Dr. Gopal Sivakumar, Vision Excellence',
    partner: 'Vision Excellence',
    summary: 'An introductory Six Sigma webinar organised with Vision Excellence. The Dean of the School of Mechanical Sciences joined to interact with the speaker.',
    galleryId: 'six-sigma-2020',
  },
  {
    id: 'lean-sigma-2020',
    title: 'Lean Sigma for Career Excellence',
    date: '2020-03-02',
    displayDate: '2 March 2020',
    academicYear: '2019-20',
    type: 'webinar',
    mode: 'On campus',
    speaker: 'Prof. Dr. Gopal Sivakumar, CEO (Lean Six Sigma) and Principal Consultant (MSME, Government of India)',
    attendance: 'UG and PG students',
    summary: 'A one-day national seminar and training session on Lean Sigma for UG and PG students.',
    galleryId: 'lean-sigma-2020',
  },
  {
    id: 'ml-lecture-2020',
    title: 'Basics of Machine Learning and Deep Learning',
    date: '2020-02-11',
    displayDate: '11 February 2020',
    academicYear: '2019-20',
    type: 'lecture',
    mode: 'On campus',
    speaker: 'Dr. M. Anandkumar, Assistant Professor, NIT Surathkal',
    venue: 'Seminar Hall, Department of Mechanical Engineering (2 PM)',
    attendance: 'Around 30 faculty members and 35 students',
    summary: 'A guest lecture introducing machine learning and deep learning to mechanical engineering students and faculty.',
    galleryId: 'ml-2020',
  },
  {
    id: 'equad-design-2020',
    title: 'Industrial Design and Conceptualization',
    date: '2020-02-04',
    displayDate: '4–5 February 2020',
    academicYear: '2019-20',
    type: 'workshop',
    mode: 'On campus',
    partner: 'EQuad Engineering Services Pvt. Ltd.',
    attendance: 'About 50 students',
    summary: 'A two-day workshop on industrial design and conceptualization with EQuad Engineering Services. Participants were presented with certificates.',
    galleryId: 'equad-2020',
  },
  {
    id: 'ti-alloys-2019',
    title: 'New Super-elastic Ti-Nb-Ta-Zr Alloys for Bio-medical Applications',
    date: '2019-09-06',
    displayDate: '6 September 2019',
    academicYear: '2019-20',
    type: 'lecture',
    mode: 'On campus',
    speaker: 'Prof. Mohamed Gebreel, Dr.Eng., Egypt-Japan University of Science and Technology (E-JUST), Egypt',
    venue: 'CSB Seminar Hall, Architecture Block',
    attendance: 'UG and PG students, research scholars and faculty members',
    summary:
      'An invited guest lecture convened by Dr. S. Rasool Mohideen (Dean, School of Mechanical Sciences) and coordinated by Dr. M. Thirumurugan, who introduced the speaker. Dr. Gebreel presented his research on titanium alloys for biomedical use, with examples of biomaterials and the challenges of processing these alloys.',
    galleryId: 'ti-alloys-2019',
  },
  {
    id: 'engine-workshop-2018',
    title: 'Engine Dismantling and Assembly',
    date: '2017-09-01',
    displayDate: '2017–18 academic year',
    academicYear: '2017-18',
    type: 'workshop',
    mode: 'On campus',
    summary: 'A one-day interactive workshop where students learned to analyse vehicle specifications and overhaul an engine by taking it apart and reassembling it.',
    galleryId: 'engine-2018',
  },
];
