/**
 * Leadership of the ASME BSACIST Student Section, 2026 term.
 * Source: ASME_BSACIST-2026 sheet -> "Actual ASME ROLES" and "MEMBER DETAILS" tabs.
 * Only names, official ASME roles and areas of interest are published.
 * Phone numbers, roll numbers and student mail IDs stay private.
 */
export interface Leader {
  id: string;
  name: string;
  asmeRole: string;
  deptRole: string;
  aoi?: string;
  group: 'advisor' | 'officer' | 'leadership';
  email?: string; // only where already approved for public display
}

export const leaders: Leader[] = [
  { id: 'thirumurugan', name: 'Dr. M. Thirumurugan', asmeRole: 'Advisor', deptRole: 'Faculty Coordinator', group: 'advisor' },
  { id: 'sathick', name: 'Sathick A. S.', asmeRole: 'Chair', deptRole: 'President', aoi: 'Aerospace', group: 'officer' },
  { id: 'kowshika', name: 'Kowshika T', asmeRole: 'Vice-Chair', deptRole: 'Secretary', aoi: 'Aerospace', group: 'officer' },
  { id: 'ibrahim', name: 'Ahamed Ibrahim Mohamed Haniffa', asmeRole: 'Secretary', deptRole: 'Vice-President', aoi: 'Heat Transfer', group: 'officer' },
  { id: 'fawwaz', name: 'Fawwaz S', asmeRole: 'Treasurer', deptRole: 'Joint Secretary', aoi: 'Aerospace', group: 'officer' },
  { id: 'abdulla', name: 'Mohamed Abdulla J', asmeRole: 'Recognised with additional leadership', deptRole: 'Public Relations', aoi: 'Design Engineering', group: 'leadership', email: 'abduniversss4@gmail.com' },
  { id: 'raiyan', name: 'Raiyan Abdul Hakeem', asmeRole: 'Recognised with additional leadership', deptRole: 'Event Coordinator', aoi: 'Robotics', group: 'leadership', email: 'raiyanabdulhakeem@gmail.com' },
  { id: 'riyadh', name: 'Mohamed Riyadh S', asmeRole: 'Recognised with additional leadership', deptRole: 'Student Coordinator', aoi: 'Design Engineering', group: 'leadership', email: 'mohamedriyadh2006@gmail.com' },
];

/** Member interests by ASME technical division (aggregate counts from the member sheet; 36 members listed). */
export const interestMix: { label: string; count: number }[] = [
  { label: 'Robotics', count: 11 },
  { label: 'Design Engineering', count: 10 },
  { label: 'Aerospace', count: 5 },
  { label: 'Manufacturing Engineering', count: 2 },
  { label: 'Internal Combustion Engine', count: 2 },
  { label: 'Computers & Information in Engineering', count: 2 },
  { label: 'Heat Transfer', count: 1 },
  { label: 'Management', count: 1 },
  { label: 'Safety Engineering & Risk Analysis', count: 1 },
  { label: 'Ocean, Offshore & Arctic Engineering', count: 1 },
];
