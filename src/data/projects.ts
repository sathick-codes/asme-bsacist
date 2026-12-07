export interface ProjectSlot {
  id: string;
  slotCode: string;
  domain: string;
  status: 'Awaiting Verified Entry';
  title: string;
  summary: string;
  deliverables: string[];
}

export const projectArchiveSlots: ProjectSlot[] = [
  {
    id: 'slot-cad-mechanical',
    slotCode: 'PRJ-TEMPLATE-01',
    domain: 'Mechanical Design & CAD',
    status: 'Awaiting Verified Entry',
    title: 'Student CAD & Mechanism Design Slot',
    summary:
      'Reserved for verified student mechanical assemblies, manufacturing fixtures, and CAD/GD&T engineering packages approved for publication.',
    deliverables: ['Problem Brief', '3D CAD Views', 'Design Calculations', 'Student Contributors (with consent)'],
  },
  {
    id: 'slot-simulation-fea',
    slotCode: 'PRJ-TEMPLATE-02',
    domain: 'Simulation, FEA & CFD',
    status: 'Awaiting Verified Entry',
    title: 'Analysis & Simulation Study Slot',
    summary:
      'Reserved for approved structural, thermal, or fluid-flow validation studies conducted by student teams in the Department of Mechanical Engineering.',
    deliverables: ['Boundary Conditions', 'Mesh & Solver Summary', 'Validation Findings'],
  },
  {
    id: 'slot-prototypes-safety',
    slotCode: 'PRJ-TEMPLATE-03',
    domain: 'Prototypes & Industrial Safety',
    status: 'Awaiting Verified Entry',
    title: 'Prototype & Hackathon Solution Archive Slot',
    summary:
      'Reserved for confirmed student hardware prototypes, safety concepts, and research papers—including approved follow-on work from INDUSTRIX 2026.',
    deliverables: ['Abstract', 'System Schematic', 'Test Observations'],
  },
];
