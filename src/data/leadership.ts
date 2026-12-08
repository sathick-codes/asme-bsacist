/**
 * Leadership of the ASME BSACIST Student Section, 2026 term.
 * Source: ASME_BSACIST-2026 sheet, "Actual ASME ROLES" tab (names, official ASME roles, mail IDs)
 * and "MEMBER DETAILS" tab (area of interest). Phone numbers and roll numbers are not published.
 */
export interface Leader {
  id: string;
  name: string;
  asmeRole: string;
  aoi?: string;
  email: string;
  group: 'advisor' | 'officer' | 'leadership';
}

export const leaders: Leader[] = [
  { id: 'thirumurugan', name: 'Dr. M. Thirumurugan', asmeRole: 'Advisor', email: 'thirumurugan@crescent.education', group: 'advisor' },
  { id: 'sathick', name: 'Sathick A. S.', asmeRole: 'Chair', aoi: 'Aerospace', email: '230021601040@crescent.education', group: 'officer' },
  { id: 'kowshika', name: 'Kowshika T', asmeRole: 'Vice-Chair', aoi: 'Aerospace', email: '230021601017@crescent.education', group: 'officer' },
  { id: 'ibrahim', name: 'Ahamed Ibrahim Mohamed Haniffa', asmeRole: 'Secretary', aoi: 'Heat Transfer', email: '240021601007@crescent.education', group: 'officer' },
  { id: 'fawwaz', name: 'Fawwaz S', asmeRole: 'Treasurer', aoi: 'Aerospace', email: '240021601062@crescent.education', group: 'officer' },
  { id: 'abdulla', name: 'Mohamed Abdulla J', asmeRole: 'Additional leadership', aoi: 'Design Engineering', email: '230021601018@crescent.education', group: 'leadership' },
  { id: 'raiyan', name: 'Raiyan Abdul Hakeem', asmeRole: 'Additional leadership', aoi: 'Robotics', email: '230021601036@crescent.education', group: 'leadership' },
  { id: 'riyadh', name: 'Mohamed Riyadh S', asmeRole: 'Additional leadership', aoi: 'Design Engineering', email: '230021601024@crescent.education', group: 'leadership' },
];

/** ASME technical divisions / areas of interest, as listed on the section's "LIST OF AOI" sheet. */
export const technicalDivisions: { code: number; name: string }[] = [
  { code: 1, name: 'Aerospace' },
  { code: 2, name: 'Applied Mechanics' },
  { code: 3, name: 'Management' },
  { code: 4, name: 'Materials Handling Engineering' },
  { code: 5, name: 'Internal Combustion Engine' },
  { code: 7, name: 'Safety Engineering & Risk Analysis' },
  { code: 8, name: 'Fluids Engineering' },
  { code: 9, name: 'Bioengineering' },
  { code: 10, name: 'Materials' },
  { code: 11, name: 'Heat Transfer' },
  { code: 12, name: 'Process Industries' },
  { code: 13, name: 'Manufacturing Engineering' },
  { code: 14, name: 'Design Engineering' },
  { code: 16, name: 'Petroleum' },
  { code: 18, name: 'Rail Transportation' },
  { code: 19, name: 'Power' },
  { code: 21, name: 'Plant Engineering & Maintenance' },
  { code: 22, name: 'International Gas Turbine Institute' },
  { code: 23, name: 'Environmental Engineering' },
  { code: 24, name: 'Technology & Society' },
  { code: 25, name: 'Dynamic Systems & Control' },
  { code: 26, name: 'Ocean, Offshore & Arctic Engineering' },
  { code: 27, name: 'Advanced Energy Systems' },
  { code: 28, name: 'Pressure Vessels & Piping' },
  { code: 29, name: 'Materials and Energy Recovery' },
  { code: 30, name: 'Solar Energy' },
  { code: 31, name: 'Computers & Information in Engineering' },
  { code: 34, name: 'Electronic & Photonic Packaging' },
  { code: 36, name: 'Fluid Power Systems & Technology' },
  { code: 38, name: 'Information Storage & Processing Systems' },
  { code: 39, name: 'Microelectromechanical Systems' },
  { code: 42, name: 'Robotics' },
];
